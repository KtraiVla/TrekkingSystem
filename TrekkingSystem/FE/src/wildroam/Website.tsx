import { useEffect, useState, type MouseEvent } from "react";
import Home, { Icon } from "./App";
import { Store } from "./context";
import { loadState, people, person, seed, tripLabel, isAdmin, postVisible } from "./model";
import { Explore, LocationDetail, TripDetail } from "./Explore";
import { Workspace } from "./Workspace";
import { TripForm } from "./TripForm";
import { Community, PostDetail } from "./Community";
import { Auth, MyTrips, Profile, Requests, Notifications, Settings } from "./Account";
import { Action, Badge, Confirm, Empty, ErrorBanner, Layout, Link, Modal, PageTitle, Panel, Skeleton, navigate } from "./ui";
import { StatePreview, StateCatalogue, ScenarioGallery } from "./PreviewStates";
import Admin from "./Admin";
import Audit from "./Audit";
import { DesignSystem } from "./DesignSystem";
import { usePageMotion } from "./Motion";
import { canonicalRoute } from "./routing";

export default function Website() {
  const [state, setState] = useState(loadState);
  const [route, setRoute] = useState(() => canonicalRoute(location.hash.replace(/^#/, "") || "/"));
  usePageMotion(route);
  const [toast, setToast] = useState("");
  const [accountMenu, setAccountMenu] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [reset, setReset] = useState(false);
  const [saveError, setSaveError] = useState(false);
  useEffect(() => {
    const handle = () => {
      const next = canonicalRoute(location.hash.replace(/^#/, "") || "/");
      if (location.hash.startsWith("#/") && location.hash !== `#${next}`) history.replaceState(history.state, "", `/#${next}`);
      setRoute(next); setAccountMenu(false); window.scrollTo({ top: 0, behavior: "instant" });
    };
    window.addEventListener("hashchange", handle);
    return () => window.removeEventListener("hashchange", handle);
  }, []);
  useEffect(() => { try { localStorage.setItem("wildroam-figma-v1", JSON.stringify(state)); setSaveError(false); } catch { setSaveError(true); } }, [state]);
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(""), 3600); return () => clearTimeout(t); }, [toast]);
  const notify = (message: string) => setToast(message);
  const path = route.split("?")[0].split("/").filter(Boolean);
  const home = path.length === 0;
  let content;
  switch (path[0]) {
    case undefined: content = <Home homeLocations={state.locations.filter(l=>l.active).slice(0,4)} homePosts={state.posts.filter(postVisible).slice(0,3).map(p=>({...p,authorName:state.profiles[p.author]?.name||person(p.author).name,authorImage:state.profiles[p.author]?.image||person(p.author).image}))} homeTrips={state.trips.filter(t=>!["DRAFT","HIDDEN","CANCELLED"].includes(t.state)).slice(0,3).map(t=>({...t,members:`${t.memberIds.length} / ${t.capacity} người`,status:t.state==="OPEN"?t.status:tripLabel[t.state]}))} guest={!state.user} unread={state.notices.filter(n => n.userId === state.user && !n.read).length} avatar={state.profiles[state.user || ""]?.image || person(state.user || "minh").image} />; break;
    case "locations": content = path[1] ? <LocationDetail key={route} id={path[1]} /> : <Explore key={route} kind="locations" />; break;
    case "trips": content = path[1] ? <TripDetail key={route} id={path[1]} /> : <Explore key={route} kind="trips" />; break;
    case "create": content = <TripForm key={route} />; break;
    case "edit": content = <TripForm key={route} id={path[1]} />; break;
    case "workspace": content = <Workspace key={`${state.user}/${route}`} id={path[1] || "2"} tab={path[2] || "overview"} />; break;
    case "community": content = <Community />; break;
    case "posts": content = <PostDetail key={route} id={path[1]} />; break;
    case "profile": content = <Profile key={`${state.user}/${route}`} id={path[1]} />; break;
    case "my-trips": content = <MyTrips />; break;
    case "requests": content = <Requests />; break;
    case "notifications": content = <Notifications />; break;
    case "settings": content = <Settings key={state.user} />; break;
    case "login": content = <Auth key={route} register={false} />; break;
    case "register": content = <Auth key={route} register />; break;
    case "admin": content = <Admin key={route} section={path[1]||""} id={path[2]} edit={path[3]==="edit"}/>; break;
    case "screens": content = <main className="shell wr-page"><PageTitle eyebrow="BẢN XEM THỬ WILDROAM" title="Khám phá toàn bộ giao diện." description="Trang này dành cho việc xem thiết kế và thử luồng. Dữ liệu minh họa được lưu trong trình duyệt, chưa kết nối backend." /><Panel title="Chọn người xem"><div className="wr-demo-roles">{[{ id: "", name: "Khách chưa đăng nhập" }, ...people.slice(0, 3), people.find(p=>p.id==="admin")!].map(p => <Action key={p.id} variant={state.user === (p.id || null) ? "primary" : "secondary"} onClick={() => { setState(s => ({ ...s, user: p.id || null })); notify(`Đang xem với vai trò ${p.name}.`); if(p.id==="admin")navigate("/admin"); }}>{p.name}</Action>)}</div><p>Minh Anh tổ chức chuyến Cát Bà, tham gia chuyến Tà Năng. Linh Nguyễn tổ chức chuyến Tà Xùa. Chọn hai người này để thử luồng gửi và duyệt yêu cầu. Chọn Quản trị viên để xem khu vực Admin.</p></Panel><div className="wr-screen-grid">{[
      ["Khám phá", [["Trang chủ", "/"], ["Danh sách địa điểm", "/locations"], ["Chi tiết địa điểm", "/locations/1"], ["Danh sách chuyến đi", "/trips"], ["Chi tiết chuyến đi", "/trips/1"]]],
      ["Chuyến đi & kế hoạch", [["Tạo chuyến đi", "/create"], ["Chỉnh sửa chuyến Cát Bà", "/edit/2"], ["Tổng quan", "/workspace/2/overview"], ["Lịch trình", "/workspace/2/schedule"], ["Vật dụng", "/workspace/2/packing"], ["Chi phí", "/workspace/2/expenses"], ["Thành viên & yêu cầu", "/workspace/2/members"]]],
      ["Khu vực Admin", [["Tổng quan Admin", "/admin"], ["Quản lý người dùng", "/admin/users"], ["Quản lý bài viết", "/admin/posts"], ["Quản lý địa điểm", "/admin/locations"], ["Quản trị chuyến đi", "/admin/trips"], ["Danh mục chuyến đi", "/admin/categories"], ["Báo cáo vi phạm", "/admin/reports"], ["Thống kê", "/admin/statistics"]]],
      ["Cộng đồng & tài khoản", [["Cộng đồng", "/community"], ["Chi tiết bài viết", "/posts/1"], ["Hồ sơ", "/profile"], ["Chuyến đi của tôi", "/my-trips"], ["Yêu cầu tham gia", "/requests"], ["Thông báo", "/notifications"], ["Cài đặt", "/settings"], ["Đăng nhập", "/login"], ["Đăng ký", "/register"], ["Rà soát PROMPT 00–39", "/audit"], ["Design System & UI Kit", "/design-system"], ["Trạng thái dùng chung", "/states"]]],
    ].map(([title, links]) => <Panel title={title as string} key={title as string}>{(links as string[][]).map(([name, url]) => <a className="wr-screen-link" href={`#${url}`} key={url}>{name}<Icon name="arrow" size={17} /></a>)}</Panel>)}</div><Action variant="secondary" onClick={() => setReset(true)}>Khôi phục dữ liệu minh họa</Action></main>; break;
    case "audit": content = <Audit />; break;
    case "design-system": content = <DesignSystem />; break;
    case "states": content = <States />; break;
    case "help": content = <main className="shell wr-page"><PageTitle eyebrow="CÙNG NHAU CHUẨN BỊ" title="Trước mỗi hành trình." description="Hãy trao đổi trực tiếp với người tổ chức về điều kiện thực tế, khả năng của bạn và kế hoạch của cả nhóm." /><Panel title="Các thông tin cần thống nhất"><p>Điểm hẹn, thời gian, lịch trình, người chuẩn bị vật dụng chung và các khoản chi dự kiến.</p><p>Chỉ tham gia khi bạn đã hiểu rõ kế hoạch và được người tổ chức chấp nhận.</p><Link to="/trips">Khám phá chuyến đi →</Link></Panel></main>; break;
    default: content = <main className="shell wr-page"><Empty title="Trang này không còn ở đây" description="Hãy trở về trang chủ để tiếp tục khám phá."><Link to="/" button>Về trang chủ</Link></Empty></main>;
  }

  if(state.user && state.accounts.find(a=>a.id===state.user)?.status==="LOCKED" && path[0]!=="screens") content=<main className="shell wr-page"><Empty title="Tài khoản đang bị khóa" description="Bạn chưa thể sử dụng chức năng thành viên. Liên hệ quản trị viên để được xem xét."><Action onClick={()=>{setState(s=>({...s,user:null}));navigate("/");}}>Đăng xuất</Action></Empty></main>;

  function intercept(e: MouseEvent<HTMLDivElement>) {
    const target = e.target as Element;
    if(target.closest(".wa-shell")) return;
    const header = target.closest(".navbar");
    if (header && target.closest(".nav-avatar, .menu-button")) { e.preventDefault(); setAccountMenu(true); return; }
    if (header && target.closest(".icon-button")) { e.preventDefault(); navigate("/notifications"); return; }
    if (target.closest(".logo")) { e.preventDefault(); navigate("/"); return; }
    if (target.closest(".back-top")) { window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" }); return; }
    const anchor = target.closest("a");
    if (anchor) {
      const href = anchor.getAttribute("href");
      if (href?.startsWith("#/")) return;
      if (href?.startsWith("#")) {
        e.preventDefault();
        const text = anchor.textContent || "";
        if (text.includes("Tạo chuyến")) { navigate("/create"); return; }
        const trip = anchor.closest(".trip-card");
        if (trip && home) { const i = [...document.querySelectorAll(".trip-card")].indexOf(trip); navigate(`/trips/${i + 1}`); return; }
        if (anchor.closest(".story-feature")) { navigate("/posts/1"); return; }
        if (href === "#destinations") { navigate(text.includes("chuyến") ? "/trips" : text.includes("câu chuyện") ? "/community" : "/locations"); return; }
        if (href === "#trips") { navigate("/trips"); return; }
        if (href === "#stories") { navigate("/community"); return; }
        if (href === "#how") { navigate("/community"); return; }
        if (href === "#footer") { notify("Nội dung hỗ trợ này chưa có trong phạm vi prototype."); return; }
      }
    }
    const dest = target.closest(".destination-card");
    if (dest && home) { const i = [...document.querySelectorAll(".destination-card")].indexOf(dest); navigate(`/locations/${i + 1}`); return; }
    const smallStory = target.closest(".story-small");
    if (smallStory && home) { const i = [...document.querySelectorAll(".story-small")].indexOf(smallStory); navigate(`/posts/${i + 2}`); return; }
    if (target.closest(".search-panel") && home) { setSearchOpen(true); return; }
    const button = target.closest("button");
    if (button && (header || target.closest(".hero-buttons, .final-cta"))) {
      const text = button.textContent || "";
      if (text.includes("Tạo chuyến")) navigate("/create");
      else if (text.includes("chuyến đi")) navigate("/trips");
      else if (text.includes("địa điểm")) navigate("/locations");
    }
  }
  return <Store.Provider value={{ state, setState, notify }}><div onKeyDown={e => { if ((e.key === "Enter" || e.key === " ") && (e.target as Element).matches(".nav-avatar")) { e.preventDefault(); setAccountMenu(true); } }} onClickCapture={intercept}>{path[0]==="admin" ? content : home ? content : <Layout><StatePreview key={route} route={route}>{content}</StatePreview></Layout>}</div>
    {toast && <div className="wr-toast" role="status"><span>✓</span>{toast}</div>}
    {saveError && <div className="wr-save-error" role="alert">Bộ nhớ trình duyệt đã đầy. Thay đổi gần nhất chưa được lưu; thử dùng ảnh nhỏ hơn.</div>}
    {accountMenu && <Modal title={state.user ? `Xin chào, ${state.profiles[state.user]?.name || person(state.user).name}` : "Chào mừng đến WILDROAM"} onClose={() => setAccountMenu(false)}><div className="wr-account-menu" onClick={e => { if ((e.target as Element).closest("a")) setAccountMenu(false); }}>{[["Khám phá địa điểm", "/locations"], ["Chuyến đi cộng đồng", "/trips"], ["Cộng đồng", "/community"], ...(isAdmin(state) ? [["Quản trị hệ thống", "/admin"]] : []), ...(state.user ? [["Hồ sơ của tôi", "/profile"], ["Chuyến đi của tôi", "/my-trips"], ["Yêu cầu tham gia", "/requests"], ["Thông báo", "/notifications"], ["Cài đặt tài khoản", "/settings"]] : [["Đăng nhập", "/login"], ["Tạo tài khoản", "/register"]]), ["Xem tất cả màn hình (prototype)", "/screens"]].map(([name, url]) => <a key={url} href={`#${url}`}>{name}<Icon name="arrow" size={17} /></a>)}{state.user && <button onClick={() => { setState(s => ({ ...s, user: null })); setAccountMenu(false); navigate("/login"); }}>Đăng xuất phiên xem thử</button>}</div></Modal>}
    {searchOpen && <Modal title="Tìm chuyến đi tiếp theo" onClose={() => setSearchOpen(false)}><form className="wr-form" onSubmit={e => { e.preventDefault(); const data = new FormData(e.currentTarget); setSearchOpen(false); navigate(`/trips?q=${encodeURIComponent(String(data.get("q") || ""))}&date=${data.get("date")}&level=${encodeURIComponent(String(data.get("level") || ""))}`); }}><label className="wr-field"><span>Địa điểm</span><input name="q" placeholder="Bạn muốn đi đâu?" /></label><label className="wr-field"><span>Khởi hành từ</span><input name="date" type="date" /></label><label className="wr-field"><span>Độ khó</span><select name="level"><option value="">Mọi cấp độ</option><option>Dễ</option><option>Trung bình</option><option>Khó</option></select></label><Action type="submit">Tìm chuyến đi →</Action></form></Modal>}
    {reset && <Confirm title="Khôi phục dữ liệu minh họa?" message="Các thay đổi thử nghiệm trong trình duyệt này sẽ được thay bằng bộ dữ liệu ban đầu." label="Khôi phục" onClose={() => setReset(false)} onConfirm={() => { setState(structuredClone(seed)); setReset(false); notify("Đã khôi phục dữ liệu."); }} />}
  </Store.Provider>;
}

function States() {
  const [stage, setStage] = useState("Đang tải");
  return <main className="shell wr-page"><PageTitle eyebrow="THƯ VIỆN TRẠNG THÁI" title="Từng trạng thái đều có lời giải." description="Các trạng thái dùng chung cho danh sách, form và phản hồi tương tác." /><div className="wr-demo-roles">{["Đang tải", "Trống", "Lỗi", "Thành công"].map(x => <Action variant={stage === x ? "primary" : "secondary"} key={x} onClick={() => setStage(x)}>{x}</Action>)}</div>{stage === "Đang tải" ? <Skeleton /> : stage === "Trống" ? <Empty title="Chưa tìm thấy chuyến đi phù hợp" description="Thử thay đổi địa điểm, thời gian hoặc độ khó."><Action onClick={() => navigate("/trips")}>Xóa bộ lọc</Action></Empty> : stage === "Lỗi" ? <Panel><ErrorBanner>Không thể tải danh sách chuyến đi. Vui lòng thử lại.</ErrorBanner><Action onClick={() => { setStage("Đang tải"); setTimeout(() => setStage("Thành công"), 700); }}>Thử lại</Action></Panel> : <Panel title="Yêu cầu đã được gửi"><Badge>Thành công</Badge><p>Người tổ chức sẽ xem xét yêu cầu của bạn.</p><Link to="/requests">Theo dõi yêu cầu →</Link></Panel>}<StateCatalogue /><ScenarioGallery /></main>;
}
