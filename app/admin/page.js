"use client";
import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import {
  LayoutDashboard,
  CalendarDays,
  Ticket,
  Wallet,
  Inbox,
  Mail,
  Users,
  History,
  ArrowUpRight,
  RefreshCw,
  LogOut,
  Plus,
  Search,
  X,

  ChevronRight,
  Sun,
  Moon,
} from "lucide-react";
import "./console.css";


const tabs = {
  Overview: LayoutDashboard,
  Events: CalendarDays,
  Requests: Inbox,
  Bookings: Ticket,
  Payments: Wallet,
  Messages: Mail,
  Users,
  Activity: History,
};
const columns = {
  Events: ["title", "event_date", "location", "price", "capacity"],
  Requests: ["title", "organizer", "event_date", "status"],
  Bookings: [
    "id",
    "customer_name",
    "event_id",
    "quantity",
    "total_price",
    "payment_status",
  ],
  Payments: [
    "booking_id",
    "event_id",
    "amount",
    "payment_status",
    "created_at",
  ],
  Messages: ["name", "subject", "status", "created_at"],
  Users: ["full_name", "email", "role", "access", "created_at"],
  Activity: ["action", "target", "created_at"],
};
const labels = {
  event_id: "Event",
  category_id: "Category",
  id: "ID",
  created_at: "Created · PKT",
  event_time: "Time · PKT",
  event_date: "Date",
  qty: "Tickets",
  status: "Status",
  payment_status: "Payment",
  total_price: "Total",
  booking_id: "Booking",
};
const cash = (n) =>
  "Rs. " + Number(n).toLocaleString("en-PK", { maximumFractionDigits: 2 });
const fallback =
  "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1400";
const human = (s) =>
  s.replaceAll("_", " ").replace(/^./, (c) => c.toUpperCase());
const date = (d, time = false) =>
  new Date(d).toLocaleString("en-GB", {
    timeZone: "Asia/Karachi",
    day: "numeric",
    month: "short",
    year: "numeric",
    ...(time ? { hour: "2-digit", minute: "2-digit" } : {}),
  });
async function api(body, posterId, records=false) {
  const {
    data: { session },
  } = await supabase.auth.getSession();
  if (!session) throw Error("Sign in with an administrator account.");
  const file = body instanceof FormData;
  const res = await fetch(
    records ? "/api/admin/records" : posterId
      ? "/api/admin?poster=" + encodeURIComponent(posterId)
      : "/api/admin",
    {
      method: body ? "POST" : "GET",
      headers: {
        Authorization: "Bearer " + session.access_token,
        ...(file ? {} : { "Content-Type": "application/json" }),
      },
      body: body ? (file ? body : JSON.stringify(body)) : undefined,
      cache: "no-store",
    },
  );
  if (!res.headers.get("content-type")?.includes("application/json"))
    throw Error(
      "Admin API returned HTTP " +
        res.status +
        ". Check app/api/admin/route.js and the server terminal.",
    );
  const json = await res.json();
  if (!res.ok) throw Error(json.error || "Request failed");
  return json;
}

function Preview({ id }) {
  const [url, setUrl] = useState("");
  useEffect(() => {
    let active = true;
    api(undefined, id)
      .then((x) => {
        if (active) setUrl(x.url);
      })
      .catch(() => {
        if (active) setUrl(null);
      });
    return () => {
      active = false;
    };
  }, [id]);
  if (!url)
    return (
      <p>
        {url === null
          ? "Unable to preview poster. Reopen this request to retry."
          : "Loading poster…"}
      </p>
    );
  return (
    <a href={url} target="_blank" rel="noopener noreferrer">
      <div
        role="img"
        aria-label="Submitted event poster"
        style={{
          height: 255,
          borderRadius: 14,
          background: 'center/contain no-repeat #101828 url("' + url + '")',
        }}
      />
      Open full poster ↗
    </a>
  );
}
export default function Admin() {
  const [archived,setArchived]=useState(false);
  const [method,setMethod]=useState("password");
  const [data, setData] = useState(null),
    [tab, setTab] = useState("Overview"),
    [q, setQ] = useState(""),
    [status, setStatus] = useState(""),
    [page, setPage] = useState(0),
    [modal, setModal] = useState(null),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false),
    [note, setNote] = useState(""),
    [dark, setDark] = useState(false);
  const dialog = useRef(null),
    version = useRef(0);
  function go(name) {
    setArchived(false);setTab(name);
    setPage(0);
    setQ("");
    setStatus("");
    setNote("");
    setError("");
  }
  async function load() {
    const v = ++version.current;
    setBusy(true);
    setError("");
    setPage(0);
    try {
      const [base, extra] = await Promise.all([api(),api(null,null,true)]);
      const result = {...base,...extra,Bookings:extra.Bookings.map(row=>{
        const copy={...row};
        delete copy.status;
        return copy;
      })};
      if (v === version.current) setData(result);
    } catch (e) {
      if (v === version.current) {
        setData(null);
        setError(e.message);
      }
    } finally {
      if (v === version.current) setBusy(false);
    }
  }
  useEffect(() => {
    setDark(localStorage.getItem("eventous-theme") === "dark");
    let timer;
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event) => {
      if (["SIGNED_IN", "SIGNED_OUT", "INITIAL_SESSION"].includes(event)) {
        clearTimeout(timer);
        version.current++;
        setData(null);
        setModal(null);
        setNote("");
        timer = setTimeout(load, 0);
      }
    });
    return () => {
      version.current++;
      clearTimeout(timer);
      subscription.unsubscribe();
    };
  }, []);
  useEffect(() => {
    if (modal) dialog.current?.showModal();
  }, [modal]);
  function open(mode, r = {}) {
    setMethod("password");setModal({ mode, r });
    setError("");
    setNote("");
  }
  function close() {
    if (!busy) {
      setModal(null);
      setError("");
    }
  }
  async function save(e, approve = false) {
    e.preventDefault();
    if (busy) return;
    const { r } = modal;
    const mode = approve ? "approve" : modal.mode;
    const form = approve ? new FormData() : new FormData(e.currentTarget);
    const v = version.current;
    setBusy(true);
    setError("");
    setPage(0);
    try {
      const file = form.get("poster");
      form.delete("poster");
      const fields = Object.fromEntries(form);
      if (file?.size) {
        if (file.size > 3000000)
          throw Error("Choose an image smaller than 3 MB.");
        const upload = new FormData();
        upload.append("image", file);
        fields.image_url = (await api(upload)).url;
      }
      if (version.current !== v) return;
      const result=await api({ section:name,action:mode,id:r.id,reason:fields.reason,fields },null,
        name!=="Events" && ["create","edit","delete","archive","restore","disable","enable"].includes(mode));
      if (version.current !== v) return;
      setModal(null);
      setNote(result?.warning || (approve ? "Event approved and published." : name==="Users" && mode==="create" ? method==="password"?"Account requested. Check the new user’s email for verification.":"Invitation sent." : "Changes saved."));
      setPage(0);
      await load();
    } catch (e) {
      if (version.current === v) setError(e.message);
    } finally {
      if (version.current === v) setBusy(false);
    }
  }
  if (!data)
    return (
      <main className="evdesk">
        <section className="deskGate">
          <Ticket />
          <h1>Eventous Admin</h1>
          <p role="status">{error || "Checking access…"}</p>
          {error && (
            <>
              <Link href="/login?next=/admin">Sign in</Link>{" "}
              <button onClick={load}>Retry</button>
            </>
          )}
        </section>
      </main>
    );
  const pending = data.Requests.filter((x) => x.status === "pending").length;
  const unread = data.Messages.filter((x) => x.status === "new").length;
  const paid = data.Payments.filter(
    (x) => x.payment_status === "sandbox_paid",
  ).reduce((s, x) => s + Number(x.amount), 0);
  const overview = tab === "Overview",
    name = overview ? "Events" : tab;
  const upcoming = data.Events.filter(
    (x) =>
      Date.parse(x.event_date + "T" + x.event_time + "+05:00") > Date.now(),
  ).sort((a, b) =>
    (a.event_date + a.event_time).localeCompare(b.event_date + b.event_time),
  );
  const canArchive=["Requests","Payments","Bookings","Activity"].includes(name);
  const hidden=new Set((data.hidden||[]).filter(h=>h.section===name).map(h=>h.record_id));
  const source = overview ? upcoming.slice(0, 4) : data[name].filter(x=>!canArchive||hidden.has(String(x.id))===archived);
  const filter = {
    Messages: "status",
    Requests: "status",
    Payments: "payment_status",
    Bookings: "payment_status",
    Users: "role",
  }[name];
  function value(k, v) {
    if (v == null || v === "") return "—";
    if (k === "event_id")
      return data.Events.find((x) => x.id === v)?.title || "#" + v;
    if (k === "category_id")
      return data.categories.find((x) => x.id === v)?.name || v;
    if (["total_price", "amount", "price"].includes(k)) return cash(v);
    if (k === "created_at" || k === "event_date")
      return date(v, k === "created_at");
    if (k === "event_time") return v.slice(0, 5);
    if (["status", "role", "payment_status"].includes(k)) return human(v);
    return String(v);
  }
  const rows = source.filter(
    (r) =>
      (!status || r[filter] === status) &&
      Object.entries(r)
        .map(([k, v]) => value(k, v))
        .join(" ")
        .toLowerCase()
        .includes(q.trim().toLowerCase()),
  );
  const size = 8;
  const { mode, r } = modal || {};
  const editing = ["edit", "create"].includes(mode);
  const item={Events:"event",Bookings:"booking",Requests:"request",Users:"user",Messages:"message",Payments:"payment draft",Activity:"activity note"}[name];
  const editable=x=>({
    Events:true, Messages:true, Bookings:true, Requests:x.status==="pending",
    Users:x.id!==data.viewer && x.role!=="admin", Payments:x.payment_status==="draft", Activity:x.manual===true
  })[name];
  const linked = (x) => name==="Users"?x.linked:name==="Bookings" ? x.payment_status==="sandbox_paid" || data.Payments.some(p=>p.booking_id===x.id) :
    name==="Requests" ? !!x.poster_path : name==="Events" &&
    [...data.Bookings, ...data.Payments, ...data.Requests].some(
      (b) => b.event_id === x.id,
    );
  const input = (key, label, type = "text", opts = {}) => (
    <label>
      {label}
      <input
        name={key}
        type={type}
        required
        defaultValue={r?.[key] ?? ""}
        {...opts}
      />
    </label>
  );
  const select=(key,label,options)=>(
    <label>{label}<select required name={key} defaultValue={r?.[key]??""}>
      <option value="" disabled>Choose {label.toLowerCase()}</option>
      {options.map(([id,title])=><option key={id} value={id}>{title}</option>)}
    </select></label>
  );
  const area=(key,label,maxLength=1000,minLength=1)=><label>{label}<textarea required name={key} rows={4} minLength={minLength} maxLength={maxLength} defaultValue={r?.[key]??""}/></label>;
  const metrics = [
    ["Upcoming events", upcoming.length, "Events"],
    ["Bookings", data.Bookings.length, "Bookings"],
    ["Sandbox revenue", cash(paid), "Payments"],
    ["Pending requests", pending, "Requests"],
  ];
  return (
    <div className="evdesk" data-dark={dark}>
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
        <small>Workspace</small>
        <nav aria-label="Admin navigation">
          {Object.entries(tabs).map(([t, I]) => (
            <button
              key={t}
              aria-current={tab === t ? "page" : undefined}
              onClick={() => go(t)}
            >
              <I />
              {t}
              {((t === "Messages" && unread > 0) ||
                (t === "Requests" && pending > 0)) && (
                <b>{t === "Messages" ? unread : pending}</b>
              )}
            </button>
          ))}
        </nav>
        <div className="deskFoot">
          <Link href="/">
            View website <ArrowUpRight />
          </Link>
          <Link href="/contact?role=organizer">
            Submit event <ArrowUpRight />
          </Link>
          <button
            onClick={async () => {
              const { error } = await supabase.auth.signOut();
              if (error) setError(error.message);
              else location.replace("/");
            }}
          >
            <LogOut />
            Sign out
          </button>
        </div>
      </aside>
      <main>
        <header>
          <span>
            Admin / <strong>{tab}</strong>
          </span>
          <div>
            <button
              aria-label="Toggle theme"
              onClick={() => {
                setDark(!dark);
                const theme = dark ? "light" : "dark";
                localStorage.setItem("eventous-theme", theme);
                document.documentElement.dataset.theme = theme;
              }}
            >
              {dark ? <Sun /> : <Moon />}
            </button>
            <button disabled={busy} onClick={load} aria-label="Refresh">
              <RefreshCw />
            </button>
            <button aria-label="Unread messages" onClick={() => go("Messages")}>
              <Mail />
              {unread}
            </button>
          </div>
        </header>
        <div className="deskTitle">
          <div>
            <h1>{overview ? "Dashboard" : tab}</h1>
            <p>
              {overview
                ? "Event activity across Pakistan"
                : "Manage your Eventous workspace"}{" "}
              · PKT
            </p>
          </div>
          <button
            className="gold"
            disabled={busy}
            onClick={() => {setArchived(false);setStatus("");setQ("");open("create")}}
          >
            <Plus />
            {name==="Users"?"Add user":"New "+item}
          </button>
        </div>
        {tab==="Users" && <Assignments users={data.Users} events={data.Events} />}
        {error && !modal && <p role="alert">{error}</p>}
        <p role="status">{busy ? "Updating…" : note}</p>
        {overview && (
          <div className="deskCards">
            {metrics.map(([label, v, t]) => {
              const I = tabs[t];
              return (
                <button key={t} onClick={() => go(t)}>
                  <I />
                  <span>{label}</span>
                  <strong>{v}</strong>
                </button>
              );
            })}
          </div>
        )}
        {name==="Activity" && <p>Automatic audit entries are read-only. You can manage manual notes.</p>}
        {name==="Payments" && <p>Safepay orders are read-only. You can manage internal payment drafts.</p>}
        {canArchive&&<button type="button" onClick={()=>{setArchived(!archived);setQ("");setStatus("");setPage(0)}}>{archived?"Show active":"Archived ("+hidden.size+")"}</button>}
        <style>{`
          .evdesk .deskScroll{overflow-x:auto}
          .evdesk .deskScroll td:last-child,.evdesk .deskScroll th:last-child{position:sticky;right:0;background:#fff;color:#172033;z-index:1}
          .evdesk[data-dark="true"] .deskScroll :is(td,th):last-child{background:#172033;color:white}
          .evdesk .deskScroll .deskActions{flex-wrap:wrap;min-width:145px;gap:6px}
          .evdesk .deskScroll .deskActions button{width:auto;height:auto;min-height:34px;padding:6px 9px;font-size:13px}
          .evdesk dialog{max-height:90dvh;overflow:auto}
          @media(max-width:680px){.evdesk .deskScroll :is(td,th):last-child{position:static}}
        `}</style>
        <section className="deskBox">
          <div className="deskTools">
            <h2>{overview ? "Upcoming events" : name + " · " + rows.length}</h2>
            {overview ? (
              <button onClick={() => go("Events")}>
                All events <ChevronRight />
              </button>
            ) : (
              <>
                <label className="deskSearch">
                  <Search />
                  <input
                    aria-label="Search records"
                    type="search"
                    placeholder="Search records"
                    value={q}
                    onChange={(e) => {
                      setQ(e.target.value);
                      setPage(0);
                    }}
                  />
                </label>
                {filter && (
                  <select
                    aria-label="Filter status or role"
                    value={status}
                    onChange={(e) => {
                      setStatus(e.target.value);
                      setPage(0);
                    }}
                  >
                    <option value="">
                      All {filter === "role" ? "roles" : "statuses"}
                    </option>
                    {[
                      ...new Set(source.map((x) => x[filter]).filter(Boolean)),
                    ].map((x) => (
                      <option key={x} value={x}>
                        {human(x)}
                      </option>
                    ))}
                  </select>
                )}
              </>
            )}
          </div>
          <div className="deskScroll">
            <table>
              <thead>
                <tr>
                  {columns[name].map((k) => (
                    <th key={k}>{labels[k] || human(k)}</th>
                  ))}
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {rows.slice(page * size, (page + 1) * size).map((x, i) => (
                  <tr key={x.id ?? i}>
                    {columns[name].map((k) => (
                      <td key={k}>
                        {k === "title" && name === "Events" ? (
                          <div className="deskEvent">
                            <span
                              style={{
                                backgroundImage:
                                  'url("' + (x.image_url || fallback) + '")',
                              }}
                            />
                            {x.title}
                          </div>
                        ) : ["status", "role", "payment_status"].includes(k) ? (
                          <span className="deskTag" data-value={x[k]}>
                            {value(k, x[k])}
                          </span>
                        ) : (
                          value(k, x[k])
                        )}
                      </td>
                    ))}
                    <td>
                      <div className="deskActions">
                        <button disabled={busy} onClick={() => open("view", x)}>
                          {name === "Requests" ? "Review" : "View"}
                        </button>
                        {canArchive && <button disabled={busy} onClick={()=>open(archived?"restore":"archive",x)}>{archived?"Restore":"Archive"}</button>}
                        {name==="Users"&&editable(x)&&<button disabled={busy} onClick={()=>open(x.access==="Disabled"?"enable":"disable",x)}>{x.access==="Disabled"?"Enable":"Disable"}</button>}
                        {!archived&&(editable(x)||name==="Requests") && (
                          <>
                            {editable(x)&&<button
                              disabled={busy}
                              aria-label={"Edit " + item + " " + x.id}
                              onClick={() => open("edit", x)}
                            >
                              Edit
                            </button>}
                            <button
                              className="danger"
                              disabled={busy||linked(x)}
                              title={linked(x)?"Protected record with linked data":"Delete "+item}
                              aria-label={"Delete " + item + " " + x.id}
                              onClick={() => open("delete", x)}
                            >
                              Delete
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {!rows.length && <p className="deskEmpty">No records found.</p>}
          {rows.length > size && (
            <div className="deskTools">
              <button disabled={!page} onClick={() => setPage(page - 1)}>
                Previous
              </button>
              Page {page + 1} of {Math.ceil(rows.length / size)}
              <button
                disabled={(page + 1) * size >= rows.length}
                onClick={() => setPage(page + 1)}
              >
                Next
              </button>
            </div>
          )}
        </section>
        {overview && (
          <div className="deskLower">
            <section className="deskBox">
              <div className="deskTools">
                <h2>Recent bookings</h2>
                <button onClick={() => go("Bookings")}>View all</button>
              </div>
              {data.Bookings.slice(0, 4).map((b) => (
                <div key={b.id} className="deskLine">
                  <Ticket />
                  <div>
                    <strong>{b.customer_name}</strong>
                    <p>{value("event_id", b.event_id)}</p>
                  </div>
                  <b>{cash(b.total_price)}</b>
                </div>
              ))}
              {!data.Bookings.length && (
                <p className="deskEmpty">No bookings yet.</p>
              )}
            </section>
            <section className="deskBox">
              <div className="deskTools">
                <h2>Needs attention</h2>
              </div>
              {[
                ["Requests", "Pending requests", pending],
                ["Messages", "Unread messages", unread],
              ].map(([t, l, n]) => (
                <button
                  key={t}
                  className="deskLine"
                  onClick={() => {
                    go(t);
                    setStatus(t === "Requests" ? "pending" : "new");
                  }}
                >
                  {l}
                  <b>{n}</b>
                  <ChevronRight />
                </button>
              ))}
              <p className="deskEmpty">Safepay sandbox · Test payments only</p>
            </section>
          </div>
        )}
      </main>
      {modal && (
        <dialog
          ref={dialog}
          aria-labelledby="deskModalTitle"
          onCancel={(e) => {
            e.preventDefault();
            close();
          }}
        >
          <form key={mode} onSubmit={save}>
            <div className="deskTools">
              <h2 id="deskModalTitle">
                {editing
                  ? mode === "create"
                    ? name==="Users"?"Add user":"New "+item
                    : "Edit "+item
                  : mode === "view"
                    ? name + " details"
                    : human(mode) + " · " + (r.title || r.subject || r.full_name || item)}
              </h2>
              <button
                type="button"
                disabled={busy}
                aria-label="Close"
                onClick={close}
              >
                <X />
              </button>
            </div>
            {editing && name!=="Events" ? (
              <div className="deskForm">
                {name==="Users" && <>
                  {input("full_name","Full name","text",{minLength:2,maxLength:100})}
                  {mode==="create"?<>
                    {input("email","Email","email")}
                    <label>Account setup<select name="method" value={method} onChange={e=>setMethod(e.target.value)}>
                      <option value="password">Create with password</option>
                      <option value="invite">Send invitation</option>
                    </select></label>
                    {method==="password"&&<>{input("password","New password","password",{minLength:8,maxLength:128,autoComplete:"new-password"})}<p>Supabase may require email verification before sign-in.</p></>}
                  </>:select("role","Role",[["user","User"],["worker","Worker"]])}
                </>}
                {name==="Messages" && <>
                  {input("name","Name")}{input("email","Email","email")}
                  {select("subject","Subject",["General Inquiry","Booking Support","Event Organizer","Technical Issue","Feedback","Other"].map(x=>[x,x]))}
                  {select("status","Status",[["new","New"],["read","Read"],["resolved","Resolved"]])}
                  {area("message","Message",1000,10)}
                </>}
                {name==="Requests" && <>
                  {input("organizer","Organizer")}{input("email","Email","email")}{input("phone","Phone","tel")}
                  {input("title","Event title")}{select("category_id","Category",data.categories.map(c=>[c.id,c.name]))}
                  {input("location","City")}{input("venue","Venue")}
                  {input("event_date","Event date","date")}{input("event_time","Time · PKT","time",{step:1})}
                  {input("price","Price · PKR","number",{min:0,step:0.01})}{input("capacity","Capacity","number",{min:1})}
                  {area("description","Description",3000,10)}
                </>}
                {name==="Bookings" && <>
                  {mode==="create"&&<>
                    {select("event_id","Event",upcoming.map(x=>[x.id,x.title]))}
                    {select("user_id","Account",data.Users.map(x=>[x.id,x.email]))}
                    {input("quantity","Tickets","number",{min:1,max:10})}
                    <p>Manual bookings are unpaid. The event price sets the total.</p>
                  </>}
                  {input("customer_name","Ticket holder")}{input("customer_email","Email","email")}{input("customer_phone","Phone","tel")}
                </>}
                {name==="Payments" && <>
                  {select("booking_id","Unpaid booking",data.Bookings.filter(b=>b.payment_status==="unpaid"&&b.total_price>0).map(b=>[b.id,"#"+b.id+" · "+b.customer_name+" · "+cash(b.total_price)]))}
                  {area("memo","Payment memo",500)}
                  <p>Internal draft only. No payment is collected or verified.</p>
                </>}
                {name==="Activity" && area("target","Activity note")}
              </div>
            ) : editing ? (
              <div className="deskForm">
                {input("title", "Event title", "text", { maxLength: 200 })}
                <label>
                  Category
                  <select
                    name="category_id"
                    required
                    defaultValue={r.category_id || ""}
                  >
                    <option value="">Select category</option>
                    {data.categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </label>
                {input("location", "City")}
                {input("venue", "Venue")}
                {input("event_date", "Date", "date")}
                {input("event_time", "Start time · PKT", "time", {
                  defaultValue: r.event_time?.slice(0, 5),
                })}
                {input("price", "Ticket price · PKR", "number", {
                  min: 0,
                  max: 9999999,
                  step: "0.01",
                })}
                {input("capacity", "Capacity (optional)", "number", {
                  required: false,
                  min: 1,
                  max: 1000000,
                })}
                <label>
                  Description
                  <textarea
                    required
                    rows={4}
                    name="description"
                    maxLength={8000}
                    defaultValue={r.description || ""}
                  />
                </label>
                {input("image_url", "Image URL", "url", {
                  defaultValue: r.image_url || fallback,
                })}
                <label>
                  Upload public poster instead (3 MB max)
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    name="poster"
                  />
                </label>
              </div>
            ) : mode === "view" ? (
              <>
                {name === "Requests" &&
                  r.status === "pending" &&
                  r.poster_path && <Preview key={r.id} id={r.id} />}
                <dl>
                  {Object.entries(r).map(
                    ([k, v]) =>
                      k !== "poster_path" && k!=="linked" && k!=="manual" &&
                      v != null && (
                        <div key={k}>
                          <dt>{labels[k] || human(k)}</dt>
                          <dd>{value(k, v)}</dd>
                        </div>
                      ),
                  )}
                </dl>
              </>
            ) : ["archive","restore","disable","enable"].includes(mode) ? (
              <p>{mode==="archive"?"Move this record to the archive? This only changes the admin list.":mode==="restore"?"Restore this record to the active list?":mode==="disable"?"Block new sign-ins for "+r.email+"? Existing access tokens may remain valid until expiry.":"Allow sign-in for "+r.email+"?"}</p>
            ) : mode === "reject" ? (
              <label>
                Reason for rejection
                <textarea
                  required
                  name="reason"
                  minLength={3}
                  maxLength={500}
                />
              </label>
            ) : (
              <p>
                {mode === "delete"
                  ? linked(r)
                    ? "Deletion blocked. This event has a linked booking, payment or request."
                    : name==="Requests"?"Delete this request permanently? Published events will remain on the website.":"Permanently delete this "+item+"? This cannot be undone."
                  : mode === "approve"
                    ? "Create an event from this request? The public site must support its new ID."
                    : "Update this message status?"}
              </p>
            )}
            {error && <p role="alert">{error}</p>}
            <div className="deskActions">
              <button type="button" disabled={busy} onClick={close}>
                Close
              </button>
              {mode === "view" &&
                name === "Requests" &&
                r.status === "pending" && (
                  <>
                    <button
                      disabled={busy}
                      type="button"
                      onClick={() => open("reject", r)}
                    >
                      Reject
                    </button>
                    <button
                      type="button"
                      className="gold"
                      disabled={busy}
                      onClick={(e) => save(e, true)}
                    >
                      {busy ? "Publishing…" : "Approve & publish"}
                    </button>
                  </>
                )}
              {mode === "view" &&
                name === "Messages" &&
                r.status !== "resolved" && (
                  <>
                    {r.status === "new" && (
                      <button type="button" onClick={() => open("read", r)}>
                        Mark read
                      </button>
                    )}
                    <button
                      type="button"
                      className="gold"
                      onClick={() => open("resolved", r)}
                    >
                      Resolve
                    </button>
                  </>
                )}
              {mode !== "view" && (
                <button
                  className={mode === "delete" ? "danger" : "gold"}
                  disabled={busy || (mode === "delete" && linked(r))}
                >
                  {busy
                    ? "Saving…"
                    : editing
                      ? name==="Users"&&mode==="create"?method==="password"?"Create user":"Send invitation":"Save "+item
                      : mode === "delete"
                        ? "Delete "+item
                        : "Confirm"}
                </button>
              )}
            </div>
          </form>
        </dialog>
      )}
    </div>
  );
}

function Assignments({users,events}){
  const workers=users.filter(u=>u.role==="worker");
  const [rows,setRows]=useState([]),[busy,setBusy]=useState(true),[error,setError]=useState("");
  useEffect(()=>{
    let active=true;
    setBusy(true);
    supabase.rpc("eventous_staff",{p_action:"list"}).then(({data,error})=>{
      if(!active)return;
      setRows(data||[]);setError(error?.message||"");setBusy(false);
    });
    return ()=>{active=false};
  },[users]);
  async function change(action,worker,event){
    if(busy)return;
    setBusy(true);setError("");
    try{
      const {data,error}=await supabase.rpc("eventous_staff",{p_action:action,p_worker:worker,p_event:event});
      if(error)throw error;
      setRows(data);
    }catch(e){setError(e.message)}finally{setBusy(false)}
  }
  return <section className="deskBox">
    <div className="deskTools"><h2>Worker assignments</h2></div>
    {workers.length?<form className="deskTools" onSubmit={e=>{
      e.preventDefault();const f=new FormData(e.currentTarget);
      change("assign",f.get("worker"),f.get("event"));
    }}>
      <select aria-label="Worker" name="worker" required defaultValue="">
        <option value="" disabled>Select worker</option>
        {workers.map(u=><option disabled={u.access==="Disabled"} key={u.id} value={u.id}>{u.full_name} · {u.email}</option>)}
      </select>
      <select aria-label="Event" name="event" required defaultValue="">
        <option value="" disabled>Select event</option>
        {events.map(e=><option key={e.id} value={e.id}>{e.title} · {e.event_date}</option>)}
      </select>
      <button className="gold" disabled={busy}>Assign event</button>
    </form>:<p className="deskEmpty">Edit a user below and choose Worker to assign an event.</p>}
    {error&&<p role="alert">{error}</p>}
    {rows.map(r=><div className="deskLine" key={r.worker_id+":"+r.event_id}>
      <span>{workers.find(u=>u.id===r.worker_id)?.email} · {events.find(e=>e.id===r.event_id)?.title||("#"+r.event_id)}</span>
      <button style={{marginLeft:"auto"}} disabled={busy} onClick={()=>change("unassign",r.worker_id,r.event_id)}>Unassign</button>
    </div>)}
  </section>
}
