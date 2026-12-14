import type { ReactNode } from "react";

const images = {
  hero: "https://images.unsplash.com/photo-1505299916137-b69793a66907?auto=format&fit=crop&w=2400&q=90",
  taXua: "https://images.unsplash.com/photo-1771011466588-303b0f674910?auto=format&fit=crop&w=1600&q=85",
  sapa: "https://images.unsplash.com/photo-1609412058473-c199497c3c5d?auto=format&fit=crop&w=1200&q=85",
  catBa: "https://images.unsplash.com/photo-1649530928914-c2df337e3007?auto=format&fit=crop&w=1200&q=85",
  taNang: "https://images.unsplash.com/photo-1785173329963-be3effef31bf?auto=format&fit=crop&w=1200&q=85",
  tripCloud: "https://images.unsplash.com/photo-1786351995807-cec7993ba5b5?auto=format&fit=crop&w=1200&q=85",
  tripForest: "https://images.unsplash.com/photo-1646337038283-4a8a302b0a3c?auto=format&fit=crop&w=1200&q=85",
  tripCamp: "https://images.unsplash.com/photo-1669213859025-f6923f631627?auto=format&fit=crop&w=1200&q=85",
  storyFeature: "https://images.unsplash.com/photo-1786029492014-89c47eee4813?auto=format&fit=crop&w=1400&q=90",
  storyOne: "https://images.unsplash.com/photo-1562593028-1fe2d15bde36?auto=format&fit=crop&w=1000&q=85",
  storyTwo: "https://images.unsplash.com/photo-1507777767380-68bdac55c642?auto=format&fit=crop&w=1000&q=85",
  cta: "https://images.unsplash.com/photo-1786029492041-29db4fe6f845?auto=format&fit=crop&w=2200&q=88",
  avatarOne: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80",
  avatarTwo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80",
  avatarThree: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80",
};

type IconName =
  | "arrow"
  | "bell"
  | "calendar"
  | "chevron"
  | "compass"
  | "location"
  | "mountain"
  | "people"
  | "plan"
  | "search"
  | "trail";

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, ReactNode> = {
    arrow: <><path d="M5 12h14" /><path d="m14 7 5 5-5 5" /></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /></>,
    chevron: <path d="m8 10 4 4 4-4" />,
    compass: <><circle cx="12" cy="12" r="9" /><path d="m15.5 8.5-2.1 4.9-4.9 2.1 2.1-4.9 4.9-2.1Z" /></>,
    location: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    mountain: <><path d="m3 19 6.2-10 3.3 4.5L15 10l6 9H3Z" /><path d="m7.5 12 1.7 1.7 1.1-1.5" /></>,
    people: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" /></>,
    plan: <><path d="M9 18H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5" /><path d="M7 8h10M7 12h6M16 19l2 2 4-5" /></>,
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    trail: <><path d="M4 20c4-8 5-1 9-10 2-5 4-3 7-8" /><path d="M16 2h4v4" /></>,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

function Logo({ light = false }: { light?: boolean }) {
  return (
    <div className={`logo ${light ? "logo-light" : ""}`}>
      <span className="logo-mark"><Icon name="mountain" size={25} /></span>
      <span>WILDROAM</span>
    </div>
  );
}

function Button({ children, variant = "primary", className = "" }: { children: ReactNode; variant?: "primary" | "secondary" | "light" | "ghost"; className?: string }) {
  return <button className={`button button-${variant} ${className}`}>{children}</button>;
}

function SectionIntro({ eyebrow, title, description, action, light = false }: { eyebrow: string; title: string; description?: string; action?: string; light?: boolean }) {
  return (
    <div className={`section-intro ${light ? "section-intro-light" : ""}`}>
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>
      {action && <a href="#destinations" className="text-link">{action}<Icon name="arrow" size={18} /></a>}
    </div>
  );
}

const destinations = [
  { name: "Tà Xùa", note: "Biển mây và sống núi", province: "Sơn La", image: images.taXua, className: "destination-feature" },
  { name: "Sa Pa", note: "Ruộng bậc thang và đường núi", province: "Lào Cai", image: images.sapa, className: "destination-sapa" },
  { name: "Cát Bà", note: "Rừng xanh chạm biển", province: "Hải Phòng", image: images.catBa, className: "destination-catba" },
  { name: "Tà Năng", note: "Cung đường xuyên cao nguyên", province: "Lâm Đồng", image: images.taNang, className: "destination-tanang" },
];

const trips = [
  { title: "Cuối tuần săn mây Tà Xùa", place: "Bắc Yên, Sơn La", date: "14–16 Tháng 6", level: "Trung bình", host: "Linh Nguyễn", members: "6 / 8 người", status: "Còn 2 chỗ", image: images.tripCloud, avatar: images.avatarOne },
  { title: "Băng rừng xanh Cát Bà", place: "Vườn quốc gia Cát Bà", date: "22–23 Tháng 6", level: "Dễ", host: "Minh Anh", members: "5 / 10 người", status: "Đang nhận thành viên", image: images.tripForest, avatar: images.avatarTwo },
  { title: "Cắm trại trên đồi Tà Năng", place: "Đức Trọng, Lâm Đồng", date: "05–07 Tháng 7", level: "Thử thách", host: "Hoàng Lê", members: "7 / 9 người", status: "Còn 2 chỗ", image: images.tripCamp, avatar: images.avatarThree },
];

function TripCard({ trip, href = "#trips" }: { trip: typeof trips[number]; href?: string }) {
  return (
    <article className="trip-card">
      <div className="trip-image">
        <img src={trip.image} alt={trip.title} />
        <span className="trip-status">{trip.status}</span>
      </div>
      <div className="trip-body">
        <div className="trip-topline"><span>{trip.level}</span><span>Minh hoạ</span></div>
        <h3>{trip.title}</h3>
        <div className="trip-facts">
          <span><Icon name="location" size={17} />{trip.place}</span>
          <span><Icon name="calendar" size={17} />{trip.date}</span>
        </div>
        <div className="trip-footer">
          <div className="host"><img src={trip.avatar} alt="" /><span><small>Người tổ chức</small>{trip.host}</span></div>
          <span className="members"><Icon name="people" size={17} />{trip.members}</span>
        </div>
        <a href={href} className="card-link">Xem chi tiết chuyến đi <Icon name="arrow" size={17} /></a>
      </div>
    </article>
  );
}

type HomePost = {id:string;title:string;content:string;image:string;authorName:string;authorImage:string;date:string};
export default function App({ guest = false, unread = 0, avatar = images.avatarTwo, homeTrips = trips, homeLocations=destinations, homePosts }: { guest?: boolean; unread?: number; avatar?: string; homeTrips?: (typeof trips[number] & {id?:string})[]; homeLocations?:(typeof destinations[number]&{id?:string})[]; homePosts?:HomePost[] }) {
  return (
    <main>
      <section className="hero">
        <img className="hero-bg" src={images.hero} alt="Hồ núi xanh ngọc giữa những dãy núi hùng vĩ" />
        <div className="hero-shade" />
        <Header guest={guest} unread={unread} avatar={avatar} />

        <div className="hero-content shell">
          <div className="hero-copy">
            <span className="eyebrow hero-eyebrow">BƯỚC RA NGOÀI. KHÁM PHÁ NHIỀU HƠN.</span>
            <h1>Có những hành trình khiến bạn nhìn <em>thế giới</em> theo cách khác.</h1>
            <p>Khám phá những cung đường mới, tìm người đồng hành và cùng nhau lên kế hoạch cho chuyến đi đáng nhớ.</p>
            <div className="hero-buttons">
              <Button variant="light">Khám phá chuyến đi <Icon name="arrow" size={19} /></Button>
              <Button variant="ghost">Tìm địa điểm</Button>
            </div>
          </div>
          <div className="hero-index"><span>01</span><i /><small>Khám phá Việt Nam</small></div>
        </div>

        <div className="search-panel shell">
          <div className="search-field">
            <span className="search-icon"><Icon name="location" size={21} /></span>
            <span><small>Địa điểm</small><strong>Bạn muốn đi đâu?</strong></span>
            <Icon name="chevron" size={18} />
          </div>
          <div className="search-field">
            <span className="search-icon"><Icon name="calendar" size={21} /></span>
            <span><small>Thời gian khởi hành</small><strong>Chọn thời gian</strong></span>
            <Icon name="chevron" size={18} />
          </div>
          <div className="search-field">
            <span className="search-icon"><Icon name="trail" size={21} /></span>
            <span><small>Độ khó</small><strong>Mọi cấp độ</strong></span>
            <Icon name="chevron" size={18} />
          </div>
          <Button className="search-button"><Icon name="search" size={20} />Tìm chuyến đi</Button>
        </div>
      </section>

      <section className="destinations section" id="destinations">
        <div className="shell">
          <SectionIntro eyebrow="ĐIỂM ĐẾN NỔI BẬT" title="Những vùng đất đang chờ bạn." description="Từ biển mây trên đỉnh núi đến những cung đường xuyên rừng." action="Khám phá tất cả" />
          <div className={`destination-grid ${homeLocations.length < 4 ? "destination-grid-compact" : ""}`}>
            {homeLocations.map((destination, index) => (
              <a href={`#/locations/${destination.id || index + 1}`} className={`destination-card ${destination.className}`} key={destination.name}>
                <img src={destination.image} alt={`${destination.name} — ${destination.note}`} />
                <div className="destination-overlay" />
                <span className="destination-number">0{index + 1}</span>
                <div className="destination-copy">
                  <span><Icon name="location" size={14} />{destination.province}</span>
                  <h3 title={destination.name}>{destination.name}</h3>
                  <p>{destination.note}</p>
                </div>
                <span className="round-arrow" aria-hidden="true"><Icon name="arrow" size={19} /></span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="trips section" id="trips">
        <div className="shell">
          <SectionIntro eyebrow="CÙNG NHAU LÊN ĐƯỜNG" title="Chuyến đi hay hơn khi có bạn đồng hành." description="Tham gia một nhóm phù hợp hoặc bắt đầu hành trình của riêng bạn." action="Xem mọi chuyến đi" />
          <div className="trip-grid">{homeTrips.map((trip) => <TripCard trip={trip} href={trip.id ? `#/trips/${trip.id}` : "#trips"} key={trip.id || trip.title} />)}</div>
        </div>
      </section>

      <section className="manifesto">
        <div className="manifesto-image">
          <img src={images.storyFeature} alt="Người leo núi đứng trước đỉnh núi lúc bình minh" />
          <span className="image-caption">Bình minh trên một cung đường mới</span>
        </div>
        <div className="manifesto-content">
          <div>
            <span className="eyebrow">KHÔNG CHỈ LÀ MỘT CHUYẾN ĐI</span>
            <h2>Đi để khám phá.<br />Đi để <em>kết nối.</em></h2>
            <p>WILDROAM giúp bạn tìm địa điểm phù hợp, gặp những người chung sở thích và cùng nhau chuẩn bị cho hành trình — từ lịch trình đến từng món đồ cần mang.</p>
            <div className="benefits">
              <div><span><Icon name="compass" size={23} /></span><strong>Khám phá địa điểm</strong><small>Tìm cảm hứng từ những vùng đất đáng đi.</small></div>
              <div><span><Icon name="people" size={23} /></span><strong>Kết nối bạn đồng hành</strong><small>Gặp những người cùng nhịp bước.</small></div>
              <div><span><Icon name="plan" size={23} /></span><strong>Cùng lập kế hoạch</strong><small>Chuẩn bị rõ ràng, đi an tâm hơn.</small></div>
            </div>
            <a href="#how" className="text-link">Về cộng đồng WILDROAM <Icon name="arrow" size={18} /></a>
          </div>
        </div>
      </section>

      <section className="how section" id="how">
        <div className="shell">
          <div className="how-heading">
            <span className="eyebrow">CÁCH WILDROAM HOẠT ĐỘNG</span>
            <h2>Từ ý tưởng đến<br />hành trình thực tế.</h2>
            <p>Ba bước đơn giản để biến một nơi bạn muốn đến thành một hành trình có những người bạn thật sự.</p>
          </div>
          <div className="steps">
            {[
              ["01", "Khám phá", "Tìm địa điểm và những chuyến đi phù hợp với nhịp độ của bạn."],
              ["02", "Kết nối", "Gửi yêu cầu tham gia hoặc tạo chuyến đi của riêng bạn."],
              ["03", "Lên kế hoạch", "Cùng nhóm sắp xếp lịch trình, vật dụng và chi phí."],
            ].map(([number, title, copy], index) => (
              <div className="step" key={number}>
                <div className="step-number">{number}</div>
                <div className="step-line"><i />{index < 2 && <span><Icon name="arrow" size={16} /></span>}</div>
                <h3>{title}</h3>
                <p>{copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="stories section" id="stories">
        <div className="shell">
          <SectionIntro eyebrow="NHẬT KÝ WILDROAM" title="Những câu chuyện ngoài đường mòn." description="Góc nhìn, kinh nghiệm và cảm hứng được kể lại bởi cộng đồng." action="Đọc tất cả câu chuyện" />
          {homePosts ? <HomeStories posts={homePosts}/> : (<div className="story-grid">
            <article className="story-feature">
              <div className="story-image"><img src={images.storyOne} alt="Người đi bộ giữa khu rừng xanh" /><span>TRẢI NGHIỆM</span></div>
              <div className="story-feature-copy">
                <div className="story-meta">12 Tháng 5, 2025 <i /> 8 phút đọc</div>
                <h3>Kinh nghiệm chuẩn bị cho chuyến trekking đầu tiên.</h3>
                <p>Từ cách chọn cung đường đến việc lắng nghe cơ thể — những điều nhỏ tạo nên một khởi đầu an toàn và nhiều cảm hứng.</p>
                <div className="story-byline"><img src={images.avatarOne} alt="" /><span><small>Viết bởi</small>Hà Linh</span></div>
                <a href="#stories" className="text-link">Đọc câu chuyện <Icon name="arrow" size={17} /></a>
              </div>
            </article>
            <div className="story-side">
              <a className="story-small" href="#/posts/2">
                <img src={images.taXua} alt="Biển mây trên núi" />
                <div><span className="story-meta">CẨM NANG · 6 PHÚT ĐỌC</span><h3>Những điều cần biết trước khi săn mây ở Tà Xùa.</h3><div className="mini-author"><img src={images.avatarTwo} alt="" />Minh Anh</div></div>
              </a>
              <a className="story-small" href="#/posts/3">
                <img src={images.storyTwo} alt="Lều cắm trại giữa khu rừng" />
                <div><span className="story-meta">CHUẨN BỊ · 5 PHÚT ĐỌC</span><h3>Danh sách vật dụng cho chuyến cắm trại cuối tuần.</h3><div className="mini-author"><img src={images.avatarThree} alt="" />Tuấn Hoàng</div></div>
              </a>
            </div>
          </div>)}
          <p className="illustrative-note">Nội dung và thông tin chuyến đi trên trang này được trình bày với mục đích minh hoạ.</p>
        </div>
      </section>

      <section className="final-cta shell">
        <img src={images.cta} alt="Dãy núi xanh trong ánh sáng sớm" />
        <div className="cta-overlay" />
        <div className="cta-copy">
          <span className="eyebrow">SẴN SÀNG LÊN ĐƯỜNG?</span>
          <h2>Chuyến đi tiếp theo<br />bắt đầu từ đây.</h2>
          <p>Tìm một hành trình phù hợp hoặc rủ mọi người cùng khám phá.</p>
          <div><Button variant="light">Khám phá chuyến đi <Icon name="arrow" size={19} /></Button><Button variant="ghost">Tạo chuyến đi</Button></div>
        </div>
      </section>

      <Footer />
    </main>
  );
}


function HomeStories({posts}:{posts:HomePost[]}){
 const first=posts[0];if(!first)return <p>Những câu chuyện từ cộng đồng sẽ được cập nhật tại đây.</p>;
 return <div className="story-grid"><article className="story-feature"><a href={`#/posts/${first.id}`} className="story-image"><img src={first.image} alt={first.title}/><span>TRẢI NGHIỆM</span></a><div className="story-feature-copy"><div className="story-meta">{new Date(first.date+"T12:00:00").toLocaleDateString("vi-VN")}</div><h3>{first.title}</h3><p>{first.content.split("\n")[0]}</p><div className="story-byline"><img src={first.authorImage} alt=""/><span><small>Viết bởi</small>{first.authorName}</span></div><a href={`#/posts/${first.id}`} className="text-link">Đọc câu chuyện <Icon name="arrow" size={17}/></a></div></article><div className="story-side">{posts.slice(1,3).map(p=><a className="story-small" href={`#/posts/${p.id}`} key={p.id}><img src={p.image} alt={p.title}/><div><span className="story-meta">NHẬT KÝ CỘNG ĐỒNG</span><h3>{p.title}</h3><div className="mini-author"><img src={p.authorImage} alt=""/>{p.authorName}</div></div></a>)}</div></div>;
}

export function Header({ guest = false, unread = 0, avatar = images.avatarTwo }: { guest?: boolean; unread?: number; avatar?: string }) { return (<header className="navbar shell">
          <a href="#/" aria-label="WILDROAM — Trang chủ"><Logo light /></a>
          <nav aria-label="Điều hướng chính">
            <a href="#/locations" aria-current={location.hash.startsWith("#/locations") ? "page" : undefined}>Khám phá</a>
            <a href="#/trips" aria-current={location.hash.startsWith("#/trips") ? "page" : undefined}>Chuyến đi</a>
            <a href="#/community" aria-current={location.hash.startsWith("#/community") ? "page" : undefined}>Cộng đồng</a>
          </nav>
          <div className="nav-actions">
            {!guest && <button className="icon-button wr-bell" aria-label={`Thông báo${unread ? `, ${unread} chưa đọc` : ""}`}><Icon name="bell" size={20} />{unread > 0 && <span className="wr-nav-count">{unread}</span>}</button>}
            {guest ? <div className="wr-guest-links"><a href="#/login">Đăng nhập</a><a className="create-button" href="#/register">Tạo tài khoản</a></div> : <img className="nav-avatar" src={avatar} alt="Mở menu tài khoản" tabIndex={0} role="button" />}
            {!guest && <Button className="create-button">+ Tạo chuyến đi</Button>}
            <button className="menu-button" aria-label="Mở menu"><span /><span /></button>
          </div>
        </header>); }
export function Footer() { return (<footer>
        <div className="shell footer-main">
          <div className="footer-brand">
            <Logo light />
            <p>Một nơi để tìm cung đường, gặp người đồng hành và cùng nhau bước ra ngoài.</p>
            <span>Vietnam · 2025</span>
          </div>
          <div className="footer-links"><h4>Khám phá</h4><a href="#destinations">Điểm đến</a><a href="#/trips" aria-current={location.hash.startsWith("#/trips") ? "page" : undefined}>Chuyến đi</a><a href="#stories">Câu chuyện</a></div>
          <div className="footer-links"><h4>Cộng đồng</h4><a href="#how">Về WILDROAM</a><a href="#trips">Tạo chuyến đi</a><a href="#stories">Chia sẻ câu chuyện</a></div>
          <div className="footer-links"><h4>Hỗ trợ</h4><a href="#/help">Trung tâm trợ giúp</a><a href="#/help">An toàn chuyến đi</a><a href="#footer">Liên hệ</a></div>
          <div className="footer-social"><h4>Theo dõi hành trình</h4><div><a href="#footer">Instagram</a><a href="#footer">Facebook</a></div></div>
        </div>
        <div className="shell footer-bottom" id="footer"><span>© 2025 WILDROAM. All rights reserved.</span><div><a href="#footer">Điều khoản</a><a href="#footer">Quyền riêng tư</a></div><button type="button" className="back-top">Trở về đầu trang ↑</button></div>
      </footer>); }
export { images, destinations, trips, Icon, Logo, Button, TripCard, SectionIntro };
