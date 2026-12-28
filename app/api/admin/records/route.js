import {createClient} from "@supabase/supabase-js";

const tables = {
  Users:"users", Requests:"event_requests", Messages:"contact_messages",
  Bookings:"bookings", Payments:"admin_payment_drafts", Activity:"admin_notes"
};
const reply = (body,status=200)=>Response.json(body,{status,headers:{"Cache-Control":"private, no-store"}});
function check(ok, message, code=400) {
  if(!ok) throw Object.assign(new Error(message),{safe:true,code});
}
async function run(query){
  const {data,error}=await query;
  check(!error, error?.code==="23505"?"That record already exists.":"Unable to save or load this record. Check the fields and linked records.",409);
  return data;
}
async function handle(req){
 try {
  const token=req.headers.get("authorization")?.match(/^Bearer (\S+)$/i)?.[1];
  check(token,"Sign in first.",401);
  const db=createClient(process.env.NEXT_PUBLIC_SUPABASE_URL,process.env.SUPABASE_SERVICE_ROLE_KEY,
    {auth:{persistSession:false,autoRefreshToken:false}});
  const {data:{user}}=await db.auth.getUser(token);
  check(user,"Session expired.",401);
  const profile=await run(db.from("users").select("role").eq("id",user.id).maybeSingle());
  check(profile?.role==="admin","Administrator access required.",403);
  if(req.method==="GET"){
    const read=(table,cols="*")=>run(db.from(table).select(cols).order("created_at",{ascending:false}));
    const [Users,Bookings,Messages,Requests,orders,drafts,logs,notes]=await Promise.all([
      read("users","id,email,full_name,role,created_at"),read("bookings"),read("contact_messages"),
      read("event_requests"),read("safepay_demo_orders","id,booking_id,event_id,amount,payment_status,created_at,paid_at,qty"),
      read("admin_payment_drafts"),read("admin_activity_logs"),read("admin_notes")
    ]);
    const latest=(a,b)=>Date.parse(b.created_at)-Date.parse(a.created_at);
    const hidden=await run(db.from("admin_hidden_records").select("*"));
    const accounts=await db.auth.admin.listUsers({page:1,perPage:1000});
    check(!accounts.error,"Cannot read Supabase Auth accounts.");
    const disabled=new Set(accounts.data.users.filter(u=>Date.parse(u.banned_until)>Date.now()).map(u=>u.id));
    const linked=new Set(Bookings.map(b=>b.user_id));
    for(const row of await run(db.from("safepay_demo_orders").select("user_id")))linked.add(row.user_id);
    for(const row of Requests)linked.add(row.reviewed_by);
    return reply({hidden,Users:Users.map(u=>({...u,access:disabled.has(u.id)?"Disabled":"Active",linked:linked.has(u.id)})),Bookings,Messages,Requests,viewer:user.id,
      Payments:[...orders,...drafts.map(x=>({...x,payment_status:"draft",event_id:Bookings.find(b=>b.id===x.booking_id)?.event_id}))].sort(latest),
      Activity:[...logs,...notes.map(x=>({...x,action:"Manual note",manual:true}))].sort(latest)});
  }
  const {section,action,id,fields:f}=await req.json();
  check(Object.hasOwn(tables,section)&&["create","edit","delete","archive","restore","disable","enable"].includes(action),"Invalid operation.");
  const table=tables[section], create=action==="create", del=action==="delete";
  check(create || (typeof id==="string"&&id.length>0)||Number.isSafeInteger(id),"Missing ID.");
  const one=(table,key)=>run(db.from(table).select("*").eq("id",key).single());
  if(["archive","restore"].includes(action)){
    check(["Requests","Payments","Bookings","Activity"].includes(section),"Invalid archive section.");
    const hidden=db.from("admin_hidden_records");
    const row={section,record_id:String(id)};
    await run(action==="archive"?hidden.insert(row):hidden.delete().match(row));
    return reply({ok:true});
  }
  check(section==="Users"||!["disable","enable"].includes(action),"Invalid operation.");
  const old=create?{}:await one(table,id);
  const str=(k,max=200,min=1)=>{
    const v=String(f[k]??"").trim();
    check(v.length>=min&&v.length<=max,"Check "+k.replaceAll("_"," ")+".");
    return v;
  };
  const email=k=>{const v=str(k,254);check(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),"Invalid email.");return v};
  let values={}, query=db.from(table), target=id;
  if(section==="Users"){
    check(create|| (id!==user.id && old.role!=="admin"),"Administrator accounts are protected.");
    if(action==="disable"||action==="enable"){
      const {error}=await db.auth.admin.updateUserById(id,{ban_duration:action==="disable"?"876000h":"none"});
      check(!error,"Unable to change access.");
    }else if(del){
      for(const t of ["bookings","safepay_demo_orders","event_requests"]){
        const rows=await run(db.from(t).select("id").eq(t==="event_requests"?"reviewed_by":"user_id",id).limit(1));
        check(!rows.length,"This account has linked records.");
      }
      const {error}=await db.auth.admin.deleteUser(id);
      check(!error,"Unable to delete this account.");
    }else if(create){
      const address=email("email"), full_name=str("full_name",100,2);
      const {data,error}=f.method==="password"
        ? await createClient(process.env.NEXT_PUBLIC_SUPABASE_URL,process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY||process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,{auth:{persistSession:false,autoRefreshToken:false}}).auth.signUp({email:address,password:str("password",128,8),options:{data:{full_name}}})
        : await db.auth.admin.inviteUserByEmail(address,{data:{full_name}});
      check(!error&&data.user&&(f.method!=="password"||data.user.identities?.length!==0),error?.message||"Account already exists or sign-up failed.");
      target=data.user.id;
    }else{
      check(["worker","user"].includes(f.role),"Invalid role.");
      await run(query.update({full_name:str("full_name",100,2),role:f.role}).eq("id",id).neq("role","admin").select("id").single());
    }
  }else{
    if(section==="Requests"){
      check(create||del||old.status==="pending","Reviewed requests are locked.");
      if(!create)check(!del||!old.poster_path,"Reject this request to preserve its poster history.");
      if(!del){
        values={email:email("email")};
        for(const k of ["organizer","phone","title","location","venue","description","event_date","event_time","price","capacity","category_id"])
          values[k]=str(k,k==="description"?3000:120);
        check(Number.isFinite(Number(values.price))&&Number(values.price)>=0,"Invalid price.");
        check(Date.parse(values.event_date+"T"+values.event_time+"+05:00")>Date.now(),"Choose a future event time.");
      }
    }
    if(section==="Messages"&&!del)values={name:str("name",100,2),email:email("email"),subject:str("subject"),message:str("message",1000,10),status:str("status")};
    if(section==="Activity"&&!del)values={actor:user.id,target:str("target",1000)};
    if(section==="Payments"&&!del){
      const b=await one("bookings",str("booking_id"));
      check(b.payment_status==="unpaid"&&b.status!=="cancelled"&&Number(b.total_price)>0,"Select an unpaid active booking.");
      values={booking_id:b.id,amount:b.total_price,memo:str("memo",500)};
    }
    if(section==="Bookings"){
      if(del){
        check(old.payment_status!=="sandbox_paid","Paid bookings must be archived.");
        for(const t of ["test_payments","safepay_demo_orders","admin_payment_drafts"])
          check(!(await run(db.from(t).select("booking_id").eq("booking_id",id).limit(1))).length,"Linked payment or draft found.");
      }else{
        values={customer_name:str("customer_name",100,2),customer_email:email("customer_email"),customer_phone:str("customer_phone",25,7)};
        if(create){
          const event=await one("events",str("event_id")), quantity=Number(f.quantity);
          check(Number.isInteger(quantity)&&quantity>=1&&quantity<=10,"Choose 1–10 tickets.");
          check(Date.parse(event.event_date+"T"+(event.event_time||"00:00")+"+05:00")>Date.now(),"Choose an upcoming event.");
          const active=await run(db.from("bookings").select("quantity").eq("event_id",event.id).neq("status","cancelled"));
          check(!event.capacity||active.reduce((n,b)=>n+b.quantity,quantity)<=event.capacity,"Insufficient capacity.");
          Object.assign(values,{event_id:event.id,user_id:str("user_id"),quantity,total_price:Math.round(Number(event.price)*100)*quantity/100,payment_status:"unpaid"});
        }
      }
    }
    let op=create?query.insert(values):(del?query.delete():query.update(values)).eq("id",id);
    if(!create&&section==="Requests")op=del?op.is("poster_path",null):op.eq("status","pending");
    if(del&&section==="Bookings")op=op.neq("payment_status","sandbox_paid");
    target=(await run(op.select("id").single())).id;
  }
  const {error}=await db.from("admin_activity_logs").insert({actor:user.id,action:action+" "+section,target:String(target)});
  return reply({ok:true,warning:error?"Saved, but activity logging failed.":null});
 }catch(e){return reply({error:e.safe?e.message:"Admin request failed."},e.safe?e.code:500)}
}
export {handle as GET, handle as POST};
