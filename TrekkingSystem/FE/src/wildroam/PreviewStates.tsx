import { useState, type ReactNode } from "react";
import { useStore } from "./context";
import { seed, type TripStatus, tripLabel } from "./model";
import { Action, Badge, Empty, ErrorBanner, Link, PageTitle, Panel, navigate } from "./ui";

export const statePages = [
 ["Người dùng Admin", "/admin/users", "Chưa có tài khoản", "Dữ liệu quản trị sẽ xuất hiện tại đây.", "rows"],
 ["Bài viết Admin", "/admin/posts", "Chưa có bài viết", "Nội dung cộng đồng sẽ xuất hiện tại đây.", "rows"],
 ["Địa điểm Admin", "/admin/locations", "Chưa có địa điểm", "Thêm một địa điểm để bắt đầu.", "rows"],
 ["Chuyến đi Admin", "/admin/trips", "Chưa có chuyến đi", "Các chuyến đi mới sẽ xuất hiện tại đây.", "rows"],
 ["Danh mục Admin", "/admin/categories", "Chưa có danh mục", "Thêm loại hoạt động cho chuyến đi.", "rows"],
 ["Báo cáo Admin", "/admin/reports", "Chưa có báo cáo", "Các báo cáo sẽ xuất hiện tại đây.", "rows"],
 ["Địa điểm", "/locations", "Chưa tìm thấy địa điểm phù hợp", "Thử thay đổi từ khóa hoặc bộ lọc.", "cards"],
 ["Chuyến đi", "/trips", "Chưa có chuyến đi phù hợp", "Mở rộng thời gian hoặc tìm một địa điểm khác.", "cards"],
 ["Cộng đồng", "/community", "Chưa có bài viết", "Những câu chuyện từ cộng đồng sẽ xuất hiện tại đây.", "posts"],
 ["Hồ sơ", "/profile", "Hồ sơ chưa có nội dung", "Các hoạt động được chia sẻ sẽ xuất hiện tại đây.", "profile"],
 ["Chuyến đi của tôi", "/my-trips", "Bạn chưa có chuyến đi nào", "Khám phá một hành trình hoặc tự tạo chuyến đi.", "cards"],
 ["Yêu cầu tham gia", "/requests", "Chưa có yêu cầu tham gia", "Tìm một nhóm có cùng nhịp bước với bạn.", "rows"],
 ["Thông báo", "/notifications", "Bạn chưa có thông báo nào", "Các cập nhật liên quan đến bạn sẽ xuất hiện tại đây.", "rows"],
 ["Lịch trình", "/workspace/2/schedule", "Chưa có hoạt động nào trong lịch trình", "Người tổ chức có thể thêm hoạt động đầu tiên.", "timeline"],
 ["Vật dụng", "/workspace/2/packing", "Chưa có vật dụng cần chuẩn bị", "Bắt đầu từ những món đồ dùng chung của nhóm.", "rows"],
 ["Chi phí", "/workspace/2/expenses", "Chưa có khoản chi nào", "Khoản chi thực tế sẽ được ghi nhận tại đây.", "rows"],
 ["Thành viên", "/workspace/2/members", "Chưa có yêu cầu chờ duyệt", "Thành viên hiện tại vẫn được giữ trong chuyến đi.", "rows"],
];
export function LoadingSurface({kind="cards"}:{kind?:string}) {
 return <div aria-busy="true" role="status" aria-label="Đang tải nội dung" className={`wr-loading-surface ${kind}`}><span className="wr-sr-only">Đang tải nội dung…</span>{[1,2,3].map(n=><div className="wr-loading-item" key={n}><div className="wr-loading-photo"/><div className="wr-loading-copy"><i/><i/><i/></div></div>)}</div>;
}
export function StatePreview({route,children}:{route:string;children:ReactNode}) {
 const params=new URLSearchParams(route.split("?")[1]);
 const mode=params.get("preview");
 const meta=statePages.find(p=>p[1]===route.split("?")[0]);
 if(!meta || !["loading","empty","error"].includes(mode||"")) return <>{children}</>;
 return <main className="shell wr-page"><PageTitle eyebrow="XEM THỬ / TRẠNG THÁI" title={meta[0]} description="Trạng thái mô phỏng phục vụ rà soát giao diện."/><p className="wr-tip">Trạng thái minh họa phục vụ duyệt giao diện; không thay đổi dữ liệu đã lưu.</p>{mode==="loading"?<LoadingSurface kind={meta[4]}/>:mode==="empty"?<Empty title={meta[2]} description={meta[3]}><Link to={meta[1]} button>Xem nội dung</Link></Empty>:<Panel><ErrorBanner>Không thể tải {meta[0].toLowerCase()}. Vui lòng thử lại.</ErrorBanner><Action onClick={()=>navigate(meta[1])}>Thử lại</Action></Panel>}<div className="wr-actions wr-margin-top"><Link to="/states">← Thư viện trạng thái</Link><Link to={meta[1]}>Về trang bình thường →</Link></div></main>;
}
export function ScenarioGallery() {
 const { setState, notify }=useStore(); const [selected,setSelected]=useState("");
 function apply(kind:string){
 const next=structuredClone(seed); next.user="minh";
 const trip=next.trips[0];
 if(kind==="participant"){trip.memberIds.push("minh");next.requests.push({id:"demo-approved",tripId:"1",userId:"minh",status:"APPROVED",message:"",date:"2027-05-14"});}
 else if(kind==="pending" || kind==="rejected" || kind==="request-cancelled") next.requests.push({id:"demo-request",tripId:"1",userId:"minh",status:kind==="pending"?"PENDING":kind==="rejected"?"REJECTED":"CANCELLED",message:"Mong được đồng hành cùng nhóm.",date:"2027-05-14"});
 else if(kind==="guest") next.user=null;
 else if(kind==="empty"){next.activities=[];next.packing=[];next.expenses=[];next.posts=[];next.reviews=[];next.notices=[];next.requests=[];}
 else if(kind==="full"){trip.capacity=trip.memberIds.length;trip.state="FULL";}
 else if(["DRAFT","ONGOING","COMPLETED","CANCELLED","HIDDEN"].includes(kind)){const t=next.trips[1];t.state=kind as TripStatus;}
 setState(next);setSelected(kind);notify("Đã nạp tình huống mẫu. Các thay đổi thử trước đó đã được đặt lại.");
 }
 return <section className="wr-kit-section"><h2>Tình huống nghiệp vụ</h2><p>Mỗi lựa chọn thay dữ liệu thử trong trình duyệt bằng một bộ mẫu nhất quán. Chỉ dùng trang này để kiểm tra prototype.</p><div className="wr-scenario-grid">{[["guest","Khách chưa đăng nhập","/trips/1"],["pending","Yêu cầu chờ duyệt","/trips/1"],["rejected","Yêu cầu bị từ chối","/trips/1"],["request-cancelled","Yêu cầu đã hủy","/requests"],["participant","Thành viên được chấp nhận","/workspace/1/overview"],["full","Chuyến đã đủ chỗ","/trips/1"],["DRAFT",tripLabel.DRAFT,"/edit/2"],["ONGOING",tripLabel.ONGOING,"/workspace/2/overview"],["COMPLETED",tripLabel.COMPLETED,"/workspace/2/overview"],["CANCELLED",tripLabel.CANCELLED,"/trips/2"],["HIDDEN",tripLabel.HIDDEN,"/trips/2"],["empty","Kế hoạch và nội dung trống","/workspace/2/schedule"]].map(([key,label,url])=><Panel key={key} title={label}>{selected===key&&<Badge>Đang dùng dữ liệu này</Badge>}<div className="wr-actions"><Action variant="secondary" onClick={()=>apply(key)}>Nạp tình huống</Action><Link to={url}>Mở trang →</Link></div></Panel>)}</div></section>;
}
export function StateCatalogue(){return <section className="wr-kit-section"><h2>Trạng thái theo từng trang</h2><p>Các liên kết dưới đây chỉ mô phỏng trạng thái giao diện. Nút thử lại quay về nội dung của trang tương ứng.</p><div className="wr-state-table">{statePages.map(([name,url])=><div key={url}><strong>{name}</strong><div className="wr-actions">{[["loading","Đang tải"],["empty","Rỗng"],["error","Lỗi & thử lại"]].map(([mode,label])=><Link key={mode} to={`${url}?preview=${mode}`}>{label}</Link>)}</div></div>)}</div></section>;}
