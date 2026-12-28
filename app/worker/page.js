"use client";

import Link from "next/link";
import {useEffect,useState,useRef} from "react";
import {LayoutDashboard,CalendarDays,Ticket,ScanLine,UserCheck,ChartColumn,User,LogOut,RefreshCw,Sun,Moon,ArrowUpRight} from "lucide-react";
import {supabase} from "@/lib/supabase";
import "../admin/console.css";

const tabs={"Overview":LayoutDashboard,"My Events":CalendarDays,Bookings:Ticket,"Verify Ticket":ScanLine,"Check-in":UserCheck,Attendance:ChartColumn,Profile:User};
const total=rows=>rows.reduce((n,r)=>n+r.quantity,0);
const day=e=>new Date(e.date+"T12:00:00+05:00").toLocaleDateString("en-GB",{timeZone:"Asia/Karachi",day:"numeric",month:"short",year:"numeric"})+" · "+(e.time?.slice(0,5)||"TBA")+" PKT";
const clock=value=>new Date(value).toLocaleString("en-GB",{timeZone:"Asia/Karachi"});
async function staff(action,event=null,booking=null){
  const {data,error}=await supabase.rpc("eventous_staff",{p_action:action,p_event:event,p_booking:booking});
  if(error)throw Error(error.message);
  return data;
}

export default function Worker(){
  const [account,setAccount]=useState(null),[tab,setTab]=useState("Overview");
  const [eventId,setEventId]=useState(null),[rows,setRows]=useState([]);
  const [q,setQ]=useState(""),[number,setNumber]=useState(""),[ticket,setTicket]=useState(null);
  const [busy,setBusy]=useState(true),[error,setError]=useState(""),[notice,setNotice]=useState("");
  const [dark,setDark]=useState(false),[refresh,setRefresh]=useState(0);
  const version=useRef(0);
  useEffect(()=>{
    setDark(localStorage.getItem("eventous-theme")==="dark");
    const {data:{subscription}}=supabase.auth.onAuthStateChange((event)=>{
      if(["SIGNED_OUT","SIGNED_IN","INITIAL_SESSION"].includes(event)){
        version.current++;setAccount(null);setRows([]);setTicket(null);setRefresh(n=>n+1);
      }
    });
    return ()=>{subscription.unsubscribe();version.current++};
  },[]);
  useEffect(()=>{
    const id=++version.current;
    setBusy(true);setError("");setRows([]);setTicket(null);setNotice("");
    async function load(){
      const {data:{session}}=await supabase.auth.getSession();
      if(!session)throw Error("Sign in with a worker account.");
      const info=await staff("dashboard");
      const selected=info.events.find(e=>e.id===eventId)||info.events[0];
      const list=selected?await staff("roster",selected.id):[];
      if(id!==version.current)return;
      setAccount(info);setRows(list);
    }
    load().catch(e=>{if(id===version.current){setAccount(null);setError(e.message)}})
      .finally(()=>{if(id===version.current)setBusy(false)});
    return ()=>{version.current++};
  },[refresh,eventId]);
  function go(t){
    setTab(t);setTicket(null);setQ("");setNumber("");setNotice("");setError("");
  }
  const events=account?.events||[];
  const current=events.find(e=>e.id===eventId)||events[0];
  async function verify(action,booking){
    const key=String(booking).trim().replace(/^#/,"");
    if(busy||!current)return;
    setTicket(null);setNotice("");setError("");
    if(!/^[1-9][0-9]*$/.test(key)||!Number.isSafeInteger(Number(key))){
      setError("Enter a valid booking ID.");return;
    }
    const id=version.current;
    setBusy(true);
    try{
      const result=await staff(action,current.id,Number(key));
      if(id!==version.current)return;
      setTicket(result);
      setRows(old=>[result,...old.filter(x=>x.id!==result.id)]);
      if(action==="checkin")setNotice("Check-in saved for "+result.quantity+" ticket(s).");
    }catch(e){
      if(id===version.current){
        setError(e.message);
        try{
          const fresh=await staff("roster",current.id);
          if(id===version.current)setRows(fresh);
        }catch{if(id===version.current){setRows([]);setAccount(null)}}
      }
    }finally{if(id===version.current)setBusy(false)}
  }
  function theme(){
    const next=dark?"light":"dark";
    document.documentElement.dataset.theme=next;
    localStorage.setItem("eventous-theme",next);setDark(!dark);
  }
  async function logout(){
    const {error}=await supabase.auth.signOut({scope:"local"});
    if(error)setError(error.message);else window.location.assign("/");
  }
  if(!account)return <div className="evdesk" data-dark={dark}>
    <main className="deskGate"><h1>Eventous Staff</h1>
    <p role="status">{busy?"Checking worker access…":error}</p>
    {!busy&&<div className="deskActions"><Link href="/login?next=/worker">Log in</Link><Link href="/">Home</Link><button onClick={()=>setRefresh(n=>n+1)}>Retry</button></div>}
    </main></div>;
  const checked=rows.filter(x=>x.checked),count=total(rows),entered=total(checked);
  const list=rows.filter(x=>(tab!=="Attendance"||x.checked)&&(x.name.toLowerCase().includes(q.trim().toLowerCase())||String(x.id).includes(q.trim().replace(/^#/,""))));
  const stats=[["My Events","Assigned events",events.length],["Bookings","Paid bookings",rows.length],["Attendance","Checked in",entered],["Check-in","Remaining tickets",count-entered]];
  return <div className="evdesk evworker" data-dark={dark}>
    <style>{`
      .evworker .deskTools{gap:14px}
      .evworker .deskLine{flex-wrap:wrap;overflow-wrap:anywhere}
      .evworker .deskLine>div{flex:1;min-width:165px}
      .evworker progress{width:100%;height:15px;accent-color:#d88a08}
      .evworker .deskTools form{display:flex;flex-wrap:wrap;gap:10px}
      .evworker .deskTools label{max-width:100%}
      .evworker select{width:min(100%,360px)}
      .evworker .deskTitle p{margin-top:6px}
      .evworker .deskTitle{gap:16px}
      .evworker header{gap:10px}
      .evworker main p{overflow-wrap:anywhere}
      .evworker aside{min-width:0}
    `}</style>
    <aside>
<Link href="/" className="deskBrand">
          <svg
            style={{
              width: 46,
              height: 46,
              transform: "none",
              stroke: "none",
              flexShrink: 0,
            }}
            width="48"
            height="48"
            viewBox="4 4 32 32"
            aria-hidden="true"
          >
            <rect x="4" y="4" width="32" height="32" rx="9" fill="#172033" />

            <path
              d="M8 12h24v5a3 3 0 0 0 0 6v5H8v-5a3 3 0 0 0 0-6z"
              fill="#ffffff"
            />

            <path
              d="M20 14.5l1.6 3.9 3.9 1.6-3.9 1.6-1.6 3.9-1.6-3.9-3.9-1.6 3.9-1.6z"
              fill="#f5a524"
            />
          </svg>
          <span>Eventous</span>
        </Link>
        
      <small>Event staff</small>
      <nav aria-label="Worker navigation">{Object.entries(tabs).map(([t,I])=>
        <button key={t} disabled={busy} aria-current={tab===t?"page":undefined} onClick={()=>go(t)}><I/>{t}</button>)}</nav>
      <div className="deskFoot"><Link href="/">View website <ArrowUpRight/></Link><button onClick={logout}><LogOut/> Log out</button></div>
    </aside>
    <main>
      <header><strong>Worker dashboard</strong><div>
        <button onClick={theme} aria-label="Toggle theme">{dark?<Sun/>:<Moon/>}</button>
        <button disabled={busy} aria-label="Refresh assignments and attendance" onClick={()=>setRefresh(n=>n+1)}><RefreshCw/></button>
      </div></header>
      <div className="deskTitle"><div><h1>{tab}</h1><p>{account.name} · Sandbox training</p></div>
        {current&&tab!=="Profile"&&<select aria-label="Active event" disabled={busy} value={current.id} onChange={e=>{go(tab);setEventId(Number(e.target.value))}}>
          {events.map(e=><option key={e.id} value={e.id}>{e.title}</option>)}
        </select>}
      </div>
      {error&&<p role="alert">{error}</p>}
      <p role="status">{busy?"Updating…":notice}</p>
      {tab==="Profile"?<section className="deskBox"><div className="deskTools"><div><h2>{account.name}</h2><p>{account.email}</p><p>Worker · {events.length} assigned events</p></div><button onClick={logout}>Log out</button></div></section>
      :!current?<section className="deskBox deskEmpty"><h2>No assigned events</h2><p>Ask an administrator to assign you an event, then refresh.</p></section>:<>
        {tab!=="My Events"&&<div className="deskTools" style={{padding:"0 0 20px"}}><div><h2>{current.title}</h2><p>{day(current)} · {[current.venue,current.city].filter(Boolean).join(", ")}</p></div>
        {tab==="Overview"&&<button className="gold" disabled={busy} onClick={()=>go("Verify Ticket")}><ScanLine/>Verify ticket</button>}</div>}
        {["Overview","Attendance"].includes(tab)&&<>
          <div className="deskCards">{stats.map(([t,label,n])=>{const I=tabs[t];return <button disabled={busy} key={label} onClick={()=>go(t)}><I/><span>{label}</span><strong>{n}</strong></button>})}</div>
          <section className="deskBox deskEmpty"><h2>{entered} of {count} ticket holders checked in</h2>
          <progress aria-label="Attendance" max={count||1} value={entered}/><p>Counts use paid sandbox bookings for this event. Each check-in covers the entire group.</p></section>
        </>}
        {["My Events","Overview"].includes(tab)&&<section className="deskBox">
          <div className="deskTools"><h2>Assigned events</h2></div>
          {events.map(e=><button key={e.id} className="deskLine" disabled={busy} onClick={()=>{go("Bookings");setEventId(e.id)}}>
            <div><strong>{e.title}</strong><p>{day(e)} · {e.city}</p></div>View bookings <ArrowUpRight/>
          </button>)}
        </section>}
        {["Bookings","Attendance"].includes(tab)&&<section className="deskBox">
          <div className="deskTools"><h2>{tab==="Bookings"?"Ticket holders":"Check-in history"}</h2>
          <input aria-label="Search bookings" type="search" value={q} placeholder="Name or booking ID" onChange={e=>setQ(e.target.value)}/></div>
          {!busy&&!list.length&&<p className="deskEmpty">No matching records.</p>}
          {list.map(r=><div key={r.id} className="deskLine"><div><strong>#{r.id} · {r.name}</strong><p>{r.quantity} ticket(s) · {r.checked?"Checked in "+clock(r.checked)+" PKT":"Awaiting arrival"}</p></div>
            {!r.checked&&<button disabled={busy} onClick={()=>{go("Check-in");setNumber(String(r.id));verify("verify",r.id)}}>Verify</button>}</div>)}
        </section>}
        {["Verify Ticket","Check-in"].includes(tab)&&<section className="deskBox">
          <div className="deskTools"><div><h2>Check a booking</h2><p>Match the holder and group size against the ticket. Sandbox tickets are for testing only.</p></div>
          <form onSubmit={e=>{e.preventDefault();verify("verify",number)}}>
            <input required inputMode="numeric" disabled={busy} aria-label="Booking ID" placeholder="Booking ID" value={number} onChange={e=>{setTicket(null);setNumber(e.target.value);setNotice("");setError("")}}/>
            <button className="gold" disabled={busy}>Verify ticket</button>
          </form></div>
          {ticket&&<div className="deskLine"><div><strong>#{ticket.id} · {ticket.name}</strong><p>Sandbox payment verified · {ticket.quantity} ticket(s)</p></div>
            {ticket.checked?<strong>Checked in · {clock(ticket.checked)} PKT</strong>:<button className="gold" disabled={busy} onClick={()=>verify("checkin",ticket.id)}>Check in group ({ticket.quantity})</button>}
          </div>}
        </section>}
      </>}
    </main>
  </div>
}
