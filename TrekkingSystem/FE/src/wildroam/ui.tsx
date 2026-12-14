import { Fragment, useEffect, useRef, useId, useState, Children, cloneElement, isValidElement, type ReactNode, type ButtonHTMLAttributes } from "react";
import { Icon, Logo, Header, Footer, TripCard } from "./App";
import { useStore } from "./context";
import { person, tripLabel, type Trip } from "./model";
import { canonicalRoute } from "./routing";

export function navigate(path: string) { location.hash = canonicalRoute(path); }
export function Action({ children, variant = "primary", className = "", loading = false, size = "m", disabled, ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "secondary" | "light" | "ghost" | "danger"; loading?: boolean; size?: "s" | "m" | "l" }) {
  return <button type="button" className={`button button-${variant} wr-button-${size} ${className}`} disabled={disabled || loading} aria-busy={loading || undefined} {...props}>{loading ? "Đang lưu…" : children}</button>;
}
export function Link({ to, children, button = false }: { to: string; children: ReactNode; button?: boolean }) {
  return <a href={`#${to}`} className={button ? "button button-primary" : "text-link"}>{children}</a>;
}
export function Layout({ children }: { children: ReactNode }) {
  const { state } = useStore();
  return <div className="wr-app"><div className="wr-top"><Header guest={!state.user} unread={state.notices.filter(n => n.userId === state.user && !n.read).length} avatar={state.profiles[state.user || ""]?.image || person(state.user || "minh").image} /></div>{children}<Footer /></div>;
}
export function PageTitle({ eyebrow, title, description, children }: { eyebrow: string; title: string; description?: string; children?: ReactNode }) {
  return <div className="wr-title"><div><span className="eyebrow">{eyebrow}</span><h1>{title}</h1>{description && <p>{description}</p>}</div>{children}</div>;
}
export function Breadcrumb({ title, parent }: { title: string; parent?: { label: string; to: string } }) {
  return <nav className="wr-breadcrumb" aria-label="Đường dẫn"><a href="#/">Trang chủ</a><span>/</span>{parent && <><a href={`#${parent.to}`}>{parent.label}</a><span>/</span></>}<span aria-current="page">{title}</span></nav>;
}
export function Badge({ children, tone = "" }: { children: ReactNode; tone?: string }) { return <span className={`wr-badge ${tone}`}>{children}</span>; }
export function Avatar({ id, size = "" }: { id: string; size?: string }) { const p = person(id); return <img className={`wr-avatar ${size}`} src={p.image} alt={p.name} />; }
export function Empty({ title = "Chưa có nội dung", description = "Nội dung sẽ xuất hiện tại đây.", children }: { title?: string; description?: string; children?: ReactNode }) {
  return <div className="wr-empty"><span className="wr-empty-icon"><Icon name="compass" size={32} /></span><h3>{title}</h3><p>{description}</p>{children}</div>;
}
export function ErrorBanner({ children }: { children: ReactNode }) { return <p className="wr-error" role="alert">{children}</p>; }
export function Panel({ title, action, children, className = "" }: { title?: string; action?: ReactNode; children: ReactNode; className?: string }) {
  return <section className={`wr-panel ${className}`}>{title && <div className="wr-panel-heading"><h2>{title}</h2>{action}</div>}{children}</section>;
}
export function Field({ label, children, hint }: { label: string; children: ReactNode; hint?: string }) {
  const id = useId(); const [error,setError] = useState("");
  function connect(nodes:ReactNode):ReactNode { return Children.map(nodes,node=>{
    if(!isValidElement(node)) return node;
    const el=node as React.ReactElement<any>;
    if(["input","select","textarea"].includes(String(el.type))) return cloneElement(el,{id,"aria-describedby":hint||error?`${id}-hint`:undefined,"aria-invalid":error?true:undefined});
    return el.props.children ? cloneElement(el,{},connect(el.props.children)) : el;
  }); }
  return <div className="wr-field" onInvalidCapture={e => setError((e.target as HTMLInputElement).validationMessage)} onInput={()=>setError("")}><label htmlFor={id}>{label}</label>{connect(children)}{(error||hint)&&<small id={`${id}-hint`} className={error?"wr-field-error":""} role={error?"alert":undefined}>{error||hint}</small>}</div>;
}
export function Pagination({page,total,onChange}:{page:number;total:number;onChange:(page:number)=>void}) {
 if(total<2)return null;
 const pages = total<=7 ? Array.from({length:total},(_,i)=>i+1) : [...new Set([1,page-1,page,page+1,total].filter(n=>n>=1&&n<=total))].sort((a,b)=>a-b);
 return <nav className="wr-pagination" aria-label="Phân trang"><Action variant="secondary" disabled={page===1} onClick={()=>onChange(page-1)}>Trước</Action>{pages.map((n,i)=><Fragment key={n}>{i>0&&n-pages[i-1]>1&&<span className="wr-pagination-gap" aria-hidden="true">…</span>}<button type="button" aria-label={`Trang ${n}`} aria-current={page===n?"page":undefined} onClick={()=>onChange(n)}>{n}</button></Fragment>)}<Action variant="secondary" disabled={page===total} onClick={()=>onChange(page+1)}>Sau</Action></nav>;
}
export function Tooltip({label,children}:{label:string;children:ReactNode}){
 const trigger=useRef<HTMLSpanElement>(null), tip=useRef<HTMLSpanElement>(null), id=useId();
 const position=()=>{
  if(!trigger.current||!tip.current)return;
  const anchor=trigger.current.getBoundingClientRect(), bubble=tip.current.getBoundingClientRect();
  const left=Math.max(12,Math.min(anchor.left,window.innerWidth-bubble.width-12));
  const top=anchor.top>=bubble.height+20?anchor.top-bubble.height-8:Math.min(anchor.bottom+8,window.innerHeight-bubble.height-12);
  tip.current.style.left=`${left}px`;tip.current.style.top=`${Math.max(12,top)}px`;
 };
 useEffect(()=>{window.addEventListener("resize",position);window.addEventListener("scroll",position,true);return()=>{window.removeEventListener("resize",position);window.removeEventListener("scroll",position,true);};},[]);
 return <span ref={trigger} className="wr-tooltip" tabIndex={0} aria-describedby={id} onMouseEnter={position} onFocus={position}>{children}<span ref={tip} role="tooltip" id={id}>{label}</span></span>;
}
export function Alert({tone="info",children}:{tone?:"success"|"warning"|"error"|"info";children:ReactNode}){return <div className={`wr-alert ${tone}`} role={tone==="error"?"alert":"status"}>{children}</div>;}
export function Tabs({ items, value, onChange }: { items: string[]; value: string; onChange: (v: string) => void }) {
  function keys(e:React.KeyboardEvent<HTMLDivElement>){
    if(!["ArrowRight","ArrowLeft","Home","End"].includes(e.key))return;
    e.preventDefault(); const index=items.indexOf(value);
    const next=e.key==="Home"?0:e.key==="End"?items.length-1:(index+(e.key==="ArrowRight"?1:-1)+items.length)%items.length;
    onChange(items[next]); const el=e.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]')[next];el?.focus({preventScroll:true});el?.scrollIntoView({block:"nearest",inline:"nearest"});
  }
  return <div className="wr-tabs" role="tablist" aria-label="Lọc nội dung" onKeyDown={keys}>{items.map(i => <button type="button" key={i} role="tab" tabIndex={value===i?0:-1} aria-selected={value === i} onClick={() => onChange(i)} className={value === i ? "active" : ""}>{i}</button>)}</div>;
}
export function Card({ trip }: { trip: Trip }) {
  const free = trip.capacity - trip.memberIds.length;
  const cardTrip = { ...trip, members: `${trip.memberIds.length} / ${trip.capacity} người`, status: trip.state === "OPEN" ? `Còn ${free} chỗ` : tripLabel[trip.state] };
  return <div onClickCapture={e => { if ((e.target as Element).closest("a")) { e.preventDefault(); e.stopPropagation(); navigate(`/trips/${trip.id}`); } }}><TripCard trip={cardTrip} /></div>;
}
export function Modal({ title, children, onClose, wide = false }: { title: string; children: ReactNode; onClose: () => void; wide?: boolean }) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  useEffect(() => { const el = ref.current; const prev = document.activeElement as HTMLElement | null; el?.showModal(); const old = document.body.style.overflow; document.body.style.overflow = "hidden"; return () => { document.body.style.overflow = old; el?.close(); prev?.focus(); }; }, []);
  return <dialog ref={ref} aria-labelledby={titleId} className={`wr-modal ${wide ? "wide" : ""}`} onCancel={e => { e.preventDefault(); onClose(); }} onClick={e => { if (e.target === ref.current) { const r = ref.current!.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) onClose(); } }}>
    <div className="wr-modal-heading"><h2 id={titleId} title={title}>{title}</h2><button type="button" className="wr-close" onClick={onClose} aria-label="Đóng">×</button></div><div className="wr-modal-body">{children}</div>
  </dialog>;
}
export function Confirm({ title, message, label = "Xác nhận", onConfirm, onClose }: { title: string; message: string; label?: string; onConfirm: () => void; onClose: () => void }) {
  return <Modal title={title} onClose={onClose}><p>{message}</p><div className="wr-actions"><Action variant="secondary" onClick={onClose}>Hủy</Action><Action onClick={onConfirm}>{label}</Action></div></Modal>;
}
export function Skeleton() { return <div className="wr-grid3" aria-label="Đang tải">{[1, 2, 3].map(n => <div key={n} className="wr-skeleton"><div /><i /><i /><i /></div>)}</div>; }
export function Brand() { return <a href="#/"><Logo /></a>; }
