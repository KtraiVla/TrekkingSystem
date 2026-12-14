import { destinations, images, trips as originalTrips } from "./App";

export type TripStatus = "DRAFT" | "OPEN" | "FULL" | "ONGOING" | "COMPLETED" | "CANCELLED" | "HIDDEN";
export type RequestStatus = "PENDING" | "APPROVED" | "REJECTED" | "CANCELLED";
export type Trip = typeof originalTrips[number] & {
  id: string; category: string; locationId: string; hostId: string; start: string; end: string;
  capacity: number; memberIds: string[]; budget: number; description: string; notes: string; state: TripStatus; previousState?: TripStatus; createdAt?: string; moderationReason?: string;
};
export const people = [
  { id: "minh", name: "Minh Anh", image: images.avatarTwo },
  { id: "linh", name: "Linh Nguyễn", image: images.avatarOne },
  { id: "hoang", name: "Hoàng Lê", image: images.avatarThree },
  { id: "ha", name: "Hà Trần", image: images.avatarOne },
  { id: "viet", name: "Quốc Việt", image: images.avatarThree },
  { id: "tram", name: "Ngọc Trâm", image: images.avatarTwo },
  { id: "nam", name: "Nam Phạm", image: images.avatarThree },
  { id: "an", name: "An Nguyễn", image: images.avatarOne },
  { id: "admin", name: "Quản trị viên", image: images.avatarThree },
];
export const person = (id: string) => people.find(p => p.id === id) || { id, name: "Thành viên", image: images.avatarThree };
export const locations = destinations.map((d, i) => ({
  ...d, active: true, id: String(i + 1), region: ["Tây Bắc", "Tây Bắc", "Đông Bắc", "Tây Nguyên"][i],
  level: ["Trung bình", "Trung bình", "Dễ", "Khó"][i],
  activity: ["Trekking", "Trekking", "Khám phá rừng", "Cắm trại"][i],
  description: [
    "Những sống núi nối tiếp nhau, những khoảng mây trôi chậm và một nhịp sống khác giữa vùng cao Sơn La.",
    "Theo những đường mòn qua ruộng bậc thang, khám phá cảnh quan và những bản làng giữa núi.",
    "Một hành trình nối rừng với biển, dành cho những bước chân thích khám phá thiên nhiên đa dạng.",
    "Những triền đồi rộng, đường mòn xuyên cao nguyên và khoảng trời đủ lớn để chậm lại.",
  ][i],
}));
export type LocationRecord = typeof locations[number] & { latitude?: number; longitude?: number; updatedAt?: string; moderationReason?: string };
export type Category = { id: string; name: string; active: boolean; description: string };
export type Account = { id: string; email: string; role: "MEMBER" | "ADMIN"; status: "ACTIVE" | "LOCKED"; createdAt?: string; reason?: string };
export type ReportStatus = "PENDING" | "REVIEWING" | "RESOLVED" | "REJECTED";
export type ReportRecord = { id: string; target: string; reason: string; note: string; status?: ReportStatus; reporterId?: string; date?: string; decision?: string; action?: string; reviewerId?: string; resolvedAt?: string };
export const reportLabel: Record<ReportStatus,string> = { PENDING:"Chờ xử lý", REVIEWING:"Đang xem xét", RESOLVED:"Đã xử lý", REJECTED:"Không chấp nhận" };
export const isAdmin = (state: State) => !!state.user && state.accounts.some(a => a.id === state.user && a.role === "ADMIN" && a.status === "ACTIVE");
export const postVisible = (p: Post) => !p.status || p.status === "VISIBLE";
export type Activity = { id: string; tripId: string; date: string; time: string; title: string; note: string };
export type Packing = { id: string; tripId: string; title: string; quantity: number; owner: string; ready: boolean };
export type Expense = { id: string; tripId: string; title: string; amount: number; payer: string; date: string; category: string; note: string };
export type JoinRequest = { id: string; tripId: string; userId: string; status: RequestStatus; message: string; date: string };
export type Post = { id: string; title: string; content: string; image: string; author: string; date: string; status?: "VISIBLE" | "HIDDEN" | "DELETED"; moderationReason?: string };
export type Review = { id: string; locationId: string; userId: string; stars: number; text: string; date?: string };
export type Notice = { id: string; userId: string; title: string; text: string; route: string; read: boolean; date: string };
export type State = {
  user: string | null; trips: Trip[]; activities: Activity[]; packing: Packing[]; expenses: Expense[];
  requests: JoinRequest[]; posts: Post[]; reviews: Review[]; notices: Notice[];
  profiles: Record<string, { name: string; bio: string; phone: string; image?: string }>;
  reports: ReportRecord[]; accounts: Account[]; locations: LocationRecord[]; categories: Category[];
};
export const uid = () => crypto.randomUUID();
export const money = (n: number) => new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND", maximumFractionDigits: 0 }).format(n);
export const dateLabel = (v: string) => new Date(v + "T12:00:00").toLocaleDateString("vi-VN");
export const tripLabel: Record<TripStatus, string> = { DRAFT: "Bản nháp", OPEN: "Đang mở đăng ký", FULL: "Đã đủ thành viên", ONGOING: "Đang diễn ra", COMPLETED: "Đã hoàn thành", CANCELLED: "Đã hủy", HIDDEN: "Đã ẩn" };
export const requestLabel: Record<RequestStatus, string> = { PENDING: "Chờ duyệt", APPROVED: "Đã chấp nhận", REJECTED: "Bị từ chối", CANCELLED: "Đã hủy" };
export const seed: State = {
  user: "minh",
  accounts: people.map((p,i)=>({id:p.id,email:`${p.id}@example.com`,role:p.id==="admin"?"ADMIN":"MEMBER",status:"ACTIVE",createdAt:`2026-10-${String(1+i).padStart(2,"0")}`})),
  locations: structuredClone(locations),
  categories: ["Trekking","Cắm trại","Dã ngoại","Leo núi","Khám phá rừng"].map((name,i)=>({id:`cat-${i+1}`,name,active:true,description:["Đi bộ khám phá các cung đường tự nhiên.","Nghỉ đêm ngoài trời và cùng chuẩn bị vật dụng.","Những hoạt động ngoài trời trong ngày.","Khám phá các cung đường có độ cao.","Tìm hiểu cảnh quan và hệ sinh thái rừng."][i]})),
  trips: originalTrips.map((t, i) => ({
    ...t, createdAt: "2026-10-14", category: ["Trekking", "Trekking", "Cắm trại"][i], id: String(i + 1), locationId: ["1", "3", "4"][i], hostId: ["linh", "minh", "hoang"][i],
    start: ["2027-06-14", "2027-06-22", "2027-07-05"][i], end: ["2027-06-16", "2027-06-23", "2027-07-07"][i],
    capacity: [8, 10, 9][i], memberIds: [["linh", "ha", "viet", "tram", "nam", "an"], ["minh", "ha", "viet", "tram", "nam"], ["hoang", "minh", "linh", "ha", "viet", "tram", "nam"]][i],
    budget: [7200000, 5000000, 8100000][i], state: "OPEN",
    description: "Một chuyến đi nhóm nhỏ để dành thời gian cho thiên nhiên và những người bạn mới. Cả nhóm cùng thống nhất lịch trình, chia sẻ các vật dụng chung và theo dõi chi phí trước khi khởi hành.",
    notes: "Chuẩn bị giày đã đi quen, nước uống và trang phục phù hợp. Trao đổi với người tổ chức về điều kiện đường đi trước ngày khởi hành. Thu gom rác và tôn trọng không gian chung.",
  })),
  activities: originalTrips.flatMap((_, i) => [
    { id: `a${i}1`, tripId: String(i + 1), date: ["2027-06-14", "2027-06-22", "2027-07-05"][i], time: "06:30", title: "Gặp nhau tại điểm hẹn", note: "Kiểm tra đồ dùng, thống nhất nhịp di chuyển của nhóm." },
    { id: `a${i}2`, tripId: String(i + 1), date: ["2027-06-14", "2027-06-22", "2027-07-05"][i], time: "10:00", title: "Bắt đầu hành trình", note: "Đi cùng nhóm và nghỉ tại các điểm đã thống nhất." },
    { id: `a${i}3`, tripId: String(i + 1), date: ["2027-06-15", "2027-06-23", "2027-07-06"][i], time: "05:30", title: "Đón bình minh", note: "Dành thời gian ngắm cảnh và chụp ảnh." },
  ]),
  packing: originalTrips.flatMap((_, i) => [
    { id: `p${i}1`, tripId: String(i + 1), title: "Túi sơ cứu", quantity: 1, owner: ["linh", "minh", "hoang"][i], ready: true },
    { id: `p${i}2`, tripId: String(i + 1), title: "Đèn pin dự phòng", quantity: 2, owner: "viet", ready: false },
    { id: `p${i}3`, tripId: String(i + 1), title: "Túi đựng rác", quantity: 6, owner: "ha", ready: true },
    { id: `p${i}4`, tripId: String(i + 1), title: "Nước uống dùng chung", quantity: 8, owner: "", ready: false },
  ]),
  expenses: originalTrips.flatMap((_, i) => [
    { id: `e${i}1`, tripId: String(i + 1), title: "Đặt xe di chuyển", amount: 2400000, payer: ["linh", "minh", "hoang"][i], date: "2027-05-10", category: "Di chuyển", note: "Khoản đặt trước cho xe của nhóm." },
    { id: `e${i}2`, tripId: String(i + 1), title: "Vật dụng dùng chung", amount: 350000, payer: "ha", date: "2027-05-12", category: "Vật dụng", note: "" },
  ]),
  requests: [
    { id: "r1", tripId: "2", userId: "an", status: "PENDING", message: "Mình có thể chuẩn bị thêm túi sơ cứu cho nhóm.", date: "2027-05-12" },
    { id: "r2", tripId: "2", userId: "linh", status: "PENDING", message: "Rất mong được khám phá Cát Bà cùng mọi người.", date: "2027-05-13" },
    { id: "r3", tripId: "3", userId: "minh", status: "APPROVED", message: "", date: "2027-05-08" },
  ],
  posts: [
    { id: "1", title: "Kinh nghiệm chuẩn bị cho chuyến trekking đầu tiên.", image: images.storyOne, author: "linh", date: "2025-05-12", content: "Một hành trình đầu tiên không cần quá xa. Điều đáng nhớ có thể đến từ một con đường nhỏ và những người bạn đồng hành.\n\nChọn cung đường vừa sức\nTìm hiểu độ dài, độ cao và thời gian dự kiến. Trao đổi với người tổ chức về kinh nghiệm của bạn để cả nhóm có thể chọn nhịp đi phù hợp.\n\nChuẩn bị những món thật sự cần\nGiày đã đi quen, nước uống, áo mưa và đèn pin là những món nên kiểm tra trước khi xuất phát. Thống nhất người mang đồ dùng chung để tránh bỏ sót.\n\nĐể lại con đường như khi bạn đến\nMang rác về, tôn trọng cảnh quan và đi cùng nhóm. Một trải nghiệm đẹp bắt đầu từ sự chuẩn bị và kết thúc bằng trách nhiệm với nơi mình đi qua." },
    { id: "2", title: "Những điều cần biết trước khi săn mây ở Tà Xùa.", image: images.taXua, author: "minh", date: "2025-05-10", content: "Không phải sáng nào mây cũng ở đó. Hãy xem chuyến đi như một cơ hội để chậm lại, tìm hiểu địa điểm và dành thời gian bên những người bạn.\n\nTrước ngày đi\nHỏi người tổ chức về đường đi và điều kiện thực tế. Chuẩn bị đồ giữ ấm phù hợp và linh hoạt điều chỉnh kế hoạch nếu cần." },
    { id: "3", title: "Danh sách vật dụng cho chuyến cắm trại cuối tuần.", image: images.storyTwo, author: "hoang", date: "2025-05-08", content: "Cùng nhau chuẩn bị giúp cả nhóm mang đủ đồ và tránh mang trùng.\n\nĐồ cá nhân và đồ dùng chung\nPhân biệt rõ đồ mỗi người cần tự mang với lều, bếp hoặc túi sơ cứu dùng chung. Ghi người phụ trách từng món trong checklist của chuyến đi.\n\nKiểm tra trước khi rời nhà\nThử đèn pin, kiểm tra túi ngủ và thống nhất cách thu gom rác với cả nhóm." },
  ],
  reviews: [
    { id: "v1", locationId: "1", userId: "ha", stars: 5, text: "Thích nhất khoảng thời gian sáng sớm. Đi cùng nhóm nhỏ và dành thời gian nghỉ sẽ dễ tận hưởng hơn." },
    { id: "v2", locationId: "1", userId: "viet", stars: 4, text: "Khung cảnh rất đáng nhớ. Nên chuẩn bị giày chắc chân và kiểm tra điều kiện trước khi đi." },
    { id: "v3", locationId: "3", userId: "linh", stars: 5, text: "Một trải nghiệm gần gũi với thiên nhiên. Nhóm mình giữ lịch trình linh hoạt để có thời gian ngắm cảnh." },
  ],
  notices: [
    { id: "n1", userId: "minh", title: "Có yêu cầu tham gia mới", text: "An Nguyễn muốn tham gia Băng rừng xanh Cát Bà.", route: "/workspace/2/members", read: false, date: "2027-05-12" },
    { id: "n2", userId: "minh", title: "Bạn đã được chấp nhận", text: "Mở kế hoạch chuyến Cắm trại trên đồi Tà Năng để cùng chuẩn bị.", route: "/workspace/3/overview", read: false, date: "2027-05-08" },
  ],
  profiles: {}, reports: [
    {id:"report-1",target:"POST:2",reason:"Thông tin sai lệch",note:"Mong quản trị viên kiểm tra lại nội dung và thông tin được chia sẻ trong bài. Đây là báo cáo minh họa.",status:"PENDING",reporterId:"ha",date:"2026-10-20"},
    {id:"report-2",target:"TRIP:1",reason:"Nội dung không phù hợp",note:"Đề nghị xem xét thông tin mô tả chuyến đi. Dữ liệu minh họa, chưa xác minh có vi phạm.",status:"REVIEWING",reporterId:"viet",date:"2026-10-21"},
  ],
};
export function loadState(): State {
  try { const data = localStorage.getItem("wildroam-figma-v1"); if(!data)return structuredClone(seed);
    const saved=JSON.parse(data);
    return { ...structuredClone(seed), ...saved, accounts: saved.accounts || structuredClone(seed.accounts), locations: saved.locations || structuredClone(seed.locations), categories: saved.categories || structuredClone(seed.categories) }; }
  catch { return structuredClone(seed); }
}
