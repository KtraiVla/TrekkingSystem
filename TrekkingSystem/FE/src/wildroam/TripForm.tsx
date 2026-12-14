import { useEffect, useState } from "react";
import { useStore } from "./context";
import { uid, person, money, dateLabel, type Trip } from "./model";
import { Icon } from "./App";
import { Action, Badge, Breadcrumb, Confirm, Empty, ErrorBanner, Field, Link, PageTitle, navigate } from "./ui";

export function TripForm({ id }: { id?: string }) {
  const { state, setState, notify } = useStore();
  const locations = state.locations;
  const original = state.trips.find(t => t.id === id);
  const [step, setStep] = useState(0), [error, setError] = useState(""), [created, setCreated] = useState("");
  const [cancel, setCancel] = useState(false);
  const [impact, setImpact] = useState(false);
  const [form, setForm] = useState({ title: original?.title || "", locationId: original?.locationId || "", category: original?.category || state.categories.find(c=>c.active)?.name || "", description: original?.description || "", start: original?.start || "", end: original?.end || "", capacity: original?.capacity || 8, budget: original?.budget || 0, notes: original?.notes || "", image: original?.image || "" });
  const [dirty, setDirty] = useState(false);
  const [leaveTarget, setLeaveTarget] = useState("");
  const set = (key: keyof typeof form, value: string | number) => { setForm(f => ({ ...f, [key]: value })); setDirty(true); };
  useEffect(() => {
    if (!dirty || created) return;
    const unload = (e: BeforeUnloadEvent) => { e.preventDefault(); };
    const click = (e: MouseEvent) => { const a = (e.target as Element).closest("a"); if (a?.getAttribute("href")?.startsWith("#")) { e.preventDefault(); e.stopPropagation(); setLeaveTarget(a.getAttribute("href")!.slice(1)); } };
    window.addEventListener("beforeunload", unload); document.addEventListener("click", click, true);
    return () => { window.removeEventListener("beforeunload", unload); document.removeEventListener("click", click, true); };
  }, [dirty, created]);
  if (!state.user) return <div className="shell wr-page"><Empty title="Đăng nhập để tạo chuyến đi" description="Một hành trình mới bắt đầu từ đây."><Link to={`/login?return=${encodeURIComponent(id ? `/edit/${id}` : "/create")}`} button>Đăng nhập</Link></Empty></div>;
  if (id && (!original || original.hostId !== state.user)) return <main className="shell wr-page"><Empty title="Bạn không có quyền chỉnh sửa chuyến đi này"><Link to="/my-trips">Chuyến đi của tôi</Link></Empty></main>;
  if (original && ["ONGOING", "COMPLETED", "CANCELLED", "HIDDEN"].includes(original.state)) return <main className="shell wr-page"><Empty title="Chuyến đi hiện không thể chỉnh sửa" description="Thông tin chỉ có thể sửa khi chuyến còn là bản nháp hoặc đang nhận thành viên."><Link to={`/trips/${id}`}>Về chuyến đi</Link></Empty></main>;
  const loc = locations.find(l => l.id === form.locationId);
  const validate = () => {
    if (!form.title.trim() || !loc || !form.description.trim()) return "Hãy điền tên chuyến, địa điểm và mô tả.";
    if (step >= 1 && (!form.start || !form.end || form.end <= form.start)) return "Ngày kết thúc phải sau ngày bắt đầu.";
    if (step >= 1 && (!Number.isInteger(form.capacity) || form.capacity < Math.max(original?.memberIds.length || 1, 1))) return "Sức chứa phải là số nguyên và không nhỏ hơn số thành viên hiện tại.";
    if(!state.categories.some(c=>c.name===form.category&&(c.active||original?.category===c.name)))return "Danh mục này không còn hoạt động. Hãy chọn danh mục khác.";
    if(loc&&!loc.active&&original?.locationId!==loc.id)return "Địa điểm này đã ngừng hoạt động.";
    if (form.budget < 0) return "Ngân sách không được âm.";
    return "";
  };
  const submit = (confirmed = false) => {
    const invalid = validate(); if (invalid) { setError(invalid); return; } setError("");
    if (step < 2) { setStep(step + 1); return; }
    if (original && !confirmed && (form.start !== original.start || form.end !== original.end || form.capacity !== original.capacity)) { setImpact(true); return; }
    setImpact(false);
    const tripId = id || uid();
    const members = original?.memberIds || [state.user!];
    const next: Trip = { ...original, id: tripId, createdAt:original?.createdAt||new Date().toISOString().slice(0,10), category: form.category, title: form.title, locationId: form.locationId, place: `${loc!.name}, ${loc!.province}`, description: form.description, notes: form.notes, start: form.start, end: form.end, date: `${dateLabel(form.start)} – ${dateLabel(form.end)}`, level: loc!.level, hostId: state.user!, host: person(state.user!).name, avatar: person(state.user!).image, capacity: form.capacity, budget: form.budget, memberIds: members, members: `${members.length} / ${form.capacity} người`, image: form.image || loc!.image, status: "Đang mở đăng ký", state: original?.state === "DRAFT" ? "DRAFT" : members.length >= form.capacity ? "FULL" : "OPEN" };
    setState(s => ({ ...s, trips: id ? s.trips.map(t => t.id === id ? next : t) : [...s.trips, next] }));
    setDirty(false); setCreated(tripId); notify(id ? "Đã lưu thông tin chuyến đi." : "Chuyến đi mới đã được tạo.");
  };
  if (created) return <main className="shell wr-page"><div className="wr-success"><span className="wr-success-icon">✓</span><span className="eyebrow">HÀNH TRÌNH BẮT ĐẦU TỪ ĐÂY</span><h1>{id ? "Thông tin đã được cập nhật." : "Chuyến đi đã được tạo!"}</h1><p>Cùng nhóm hoàn thiện lịch trình và những vật dụng cần chuẩn bị.</p><div className="wr-mini-trip"><img src={form.image || loc!.image} alt="" /><div><h3>{form.title}</h3><p>{dateLabel(form.start)} – {dateLabel(form.end)}</p><Badge>Người tổ chức · {person(state.user!).name}</Badge></div></div><div className="wr-actions"><Link to={`/workspace/${created}/overview`} button>Lập kế hoạch chuyến đi →</Link><Link to={`/trips/${created}`}>Xem chuyến đi</Link></div></div></main>;
  return <main className="shell wr-page"><Breadcrumb title={id ? "Chỉnh sửa chuyến đi" : "Tạo chuyến đi"} /><div className="wr-form-intro"><PageTitle eyebrow="HÀNH TRÌNH CỦA BẠN" title={id ? "Hoàn thiện chuyến đi." : "Rủ nhau đi một nơi mới."} description="Bắt đầu với những thông tin cần thiết. Sau đó cùng nhóm chuẩn bị cho hành trình." /></div><div className="wr-create-grid"><div><ol className="wr-stepper">{["Thông tin", "Thời gian & quy mô", "Kiểm tra"].map((s, i) => <li key={s} className={i <= step ? "active" : ""}><span>{i < step ? "✓" : i + 1}</span><strong>{s}</strong></li>)}</ol>
    <form className="wr-form-panel" onSubmit={e => { e.preventDefault(); submit(); }}>
      <h2>{["Kể về chuyến đi của bạn", "Chọn thời gian, tìm đồng đội", "Mọi thứ đã sẵn sàng?"][step]}</h2>
      {step === 0 && <><Field label="Tên chuyến đi *"><input required value={form.title} onChange={e => set("title", e.target.value)} placeholder="Ví dụ: Cuối tuần săn mây Tà Xùa" /></Field><div className="wr-grid2"><Field label="Địa điểm *"><select required value={form.locationId} onChange={e => set("locationId", e.target.value)}><option value="">Chọn địa điểm trong hệ thống</option>{locations.filter(l=>l.active||l.id===original?.locationId).map(l => <option key={l.id} value={l.id}>{l.name}, {l.province}</option>)}</select></Field><Field label="Loại hoạt động"><select value={form.category} onChange={e => set("category", e.target.value)}>{state.categories.filter(c=>c.active||c.name===original?.category).map(c=><option key={c.id} value={c.name}>{c.name}{!c.active?" (ngừng hoạt động)":""}</option>)}</select></Field></div><Field label="Mô tả *"><textarea required value={form.description} onChange={e => set("description", e.target.value)} placeholder="Bạn muốn chia sẻ trải nghiệm nào cùng nhóm?" rows={5} /></Field><Field label="Ảnh bìa" hint="JPG, PNG hoặc WebP, tối đa 2 MB. Nếu chưa chọn, dùng ảnh địa điểm."><input type="file" accept="image/jpeg,image/png,image/webp" onChange={e => { const f = e.target.files?.[0]; if (!f) return; if (f.size > 2 * 1024 * 1024) { setError("Ảnh phải nhỏ hơn 2 MB."); return; } const reader = new FileReader(); reader.onload = () => set("image", String(reader.result)); reader.readAsDataURL(f); }} /></Field>{form.image && <div className="wr-upload-preview"><img src={form.image} alt="Ảnh bìa đã chọn" /><Action variant="light" onClick={() => set("image", "")}>Xóa ảnh</Action></div>}</>}
      {step === 1 && <><div className="wr-grid2"><Field label="Ngày bắt đầu *"><input type="date" required value={form.start} onChange={e => set("start", e.target.value)} /></Field><Field label="Ngày kết thúc *"><input type="date" required min={form.start} value={form.end} onChange={e => set("end", e.target.value)} /></Field><Field label="Số thành viên tối đa *" hint="Bao gồm người tổ chức."><input type="number" required min={original?.memberIds.length || 1} step={1} value={form.capacity} onChange={e => set("capacity", Number(e.target.value))} /></Field><Field label="Ngân sách dự kiến cả nhóm (VND)" hint="Số ước tính, không phải khoản thanh toán."><input type="number" min={0} value={form.budget} onChange={e => set("budget", Number(e.target.value))} /></Field></div><Field label="Lưu ý chuẩn bị"><textarea value={form.notes} onChange={e => set("notes", e.target.value)} placeholder="Những điều bạn muốn nhóm biết trước khi đi…" /></Field></>}
      {step === 2 && <><div className="wr-upload-preview"><img src={form.image || loc?.image} alt="" /></div><div className="wr-section-heading"><h3>{form.title}</h3><button type="button" className="text-link" onClick={() => setStep(0)}>Sửa thông tin</button></div><p>{form.description}</p><dl className="wr-facts"><dt>Địa điểm</dt><dd>{loc?.name}</dd><dt>Hoạt động</dt><dd>{form.category}</dd><dt>Thời gian</dt><dd>{dateLabel(form.start)} – {dateLabel(form.end)}</dd><dt>Sức chứa</dt><dd>{form.capacity} người</dd><dt>Ngân sách cả nhóm</dt><dd>{money(form.budget)}</dd></dl><button type="button" className="text-link" onClick={() => setStep(1)}>Sửa thời gian & quy mô</button>{original && <p className="wr-tip">Thay đổi thời gian hoặc sức chứa có thể ảnh hưởng đến thành viên. Hãy kiểm tra thông tin trước khi lưu.</p>}</>}
      {error && <ErrorBanner>{error}</ErrorBanner>}<div className="wr-form-actions"><Action variant="secondary" onClick={() => step ? setStep(step - 1) : setCancel(true)}>{step ? "Quay lại" : "Hủy"}</Action><Action type="submit">{step === 2 ? id ? "Lưu thay đổi" : "Tạo chuyến đi" : "Tiếp tục"} <Icon name="arrow" size={18} /></Action></div>
    </form></div><aside className="wr-form-aside"><img src={loc?.image || locations[0].image} alt="Khung cảnh thiên nhiên" /><span className="eyebrow">CÙNG NHAU LÊN ĐƯỜNG</span><h2>Một kế hoạch rõ ràng.<br />Một hành trình đáng nhớ.</h2><p>Chia sẻ thông tin cụ thể giúp mọi người tìm được chuyến đi phù hợp.</p><ol><li>Chọn địa điểm trong hệ thống.</li><li>Thống nhất thời gian và quy mô nhóm.</li><li>Cùng chuẩn bị lịch trình, vật dụng và chi phí.</li></ol></aside></div>
    {impact && <Confirm title="Cập nhật thời gian hoặc quy mô?" message="Thay đổi này ảnh hưởng đến kế hoạch của các thành viên hiện tại. Hãy thống nhất với nhóm trước khi lưu." label="Lưu thay đổi" onClose={() => setImpact(false)} onConfirm={() => submit(true)} />}
    {(cancel || leaveTarget) && <Confirm title="Rời trang khi chưa lưu?" message="Thông tin bạn đang nhập sẽ không được lưu." label="Rời trang" onClose={() => { setCancel(false); setLeaveTarget(""); }} onConfirm={() => { setDirty(false); navigate(leaveTarget || "/my-trips"); }} />}
  </main>;
}
