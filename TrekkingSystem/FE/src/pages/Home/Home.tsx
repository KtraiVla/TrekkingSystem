import { Link } from 'react-router-dom';
import './Home.css';
import heroImg from '../../assets/home_hero.png';
import locationImg from '../../assets/home_location.png';
import locImg2 from '../../assets/home_loc_2.png';
import locImg3 from '../../assets/home_loc_3.png';
import tripImg1 from '../../assets/home_trip_1.png';
import tripImg2 from '../../assets/home_trip_2.png';
import communityImg from '../../assets/home_community.png';

const Home = () => {
  return (
    <div className="home-wrapper">
      {/* SECTION 1: HERO */}
      <section className="home-hero">
        <img src={heroImg} alt="Vietnamese mountain peak at sunrise" className="hero-bg-img" />
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="hero-heading">Đi xa hơn.<br/>Đi cùng nhau.</h1>
          <p className="hero-subtitle">
            Khám phá những cung đường mới, tìm bạn đồng hành và cùng nhau lên kế hoạch cho chuyến đi tiếp theo.
          </p>
          <div className="hero-actions">
            <Link to="/trips" className="ds-btn ds-btn-primary">Khám phá chuyến đi</Link>
            <Link to="/locations" className="ds-btn ds-btn-secondary-light">Khám phá địa điểm</Link>
          </div>
        </div>
      </section>

      {/* SECTION 2: LOCATIONS */}
      <section className="section-container">
        <h2 className="section-title">Những nơi đáng để đặt chân đến</h2>
        <div className="grid-locations">
          {/* Card 1 */}
          <Link to="/locations/1" className="location-card" style={{textDecoration: 'none'}}>
            <div className="loc-img-wrapper">
              <img src={locationImg} alt="Tà Xùa" />
            </div>
            <div className="loc-info">
              <div className="loc-header">
                <h3>Tà Xùa, Sơn La</h3>
                <span className="loc-rating">★ 4.9</span>
              </div>
              <p className="loc-meta">Tây Bắc • <span className="badge-difficulty badge-hard">Khó</span></p>
            </div>
          </Link>
          {/* Card 2 */}
          <Link to="/locations/1" className="location-card" style={{textDecoration: 'none'}}>
            <div className="loc-img-wrapper">
              <img src={locImg2} alt="Núi Bà Đen" />
            </div>
            <div className="loc-info">
              <div className="loc-header">
                <h3>Núi Bà Đen, Tây Ninh</h3>
                <span className="loc-rating">★ 4.7</span>
              </div>
              <p className="loc-meta">Đông Nam Bộ • <span className="badge-difficulty badge-medium">Trung bình</span></p>
            </div>
          </Link>
          {/* Card 3 */}
          <Link to="/locations/1" className="location-card" style={{textDecoration: 'none'}}>
            <div className="loc-img-wrapper">
              <img src={locImg3} alt="Tà Năng Phan Dũng" />
            </div>
            <div className="loc-info">
              <div className="loc-header">
                <h3>Tà Năng - Phan Dũng</h3>
                <span className="loc-rating">★ 4.8</span>
              </div>
              <p className="loc-meta">Lâm Đồng • <span className="badge-difficulty badge-hard">Khó</span></p>
            </div>
          </Link>
          {/* Card 4 */}
          <Link to="/locations/1" className="location-card" style={{textDecoration: 'none'}}>
            <div className="loc-img-wrapper">
              <img src={tripImg1} alt="Bạch Mộc Lương Tử" />
            </div>
            <div className="loc-info">
              <div className="loc-header">
                <h3>Bạch Mộc Lương Tử</h3>
                <span className="loc-rating">★ 4.9</span>
              </div>
              <p className="loc-meta">Lào Cai • <span className="badge-difficulty badge-hard">Khó</span></p>
            </div>
          </Link>
        </div>
      </section>

      {/* SECTION 3: TRIPS */}
      <section className="section-container section-bg-sand">
        <h2 className="section-title">Những chuyến đi đang tìm bạn đồng hành</h2>
        <div className="grid-trips">
          {/* Trip 1 */}
          <Link to="/trips/1" className="trip-card" style={{textDecoration: 'none'}}>
            <div className="trip-img-wrapper">
              <img src={tripImg2} alt="Chuyến đi Tà Xùa" />
              <span className="badge-status badge-open">Đang mở</span>
            </div>
            <div className="trip-info">
              <h3 className="trip-title">Săn mây Tà Xùa cuối tuần</h3>
              <p className="trip-meta">📍 Tà Xùa, Sơn La • 📅 24/11 - 26/11</p>
              <div className="trip-footer">
                <div className="trip-organizer">
                  <div className="avatar-placeholder">H</div>
                  <span>Hoàng Nguyễn</span>
                </div>
                <span className="trip-members">4/10 thành viên</span>
              </div>
            </div>
          </Link>
          {/* Trip 2 */}
          <Link to="/trips/1" className="trip-card" style={{textDecoration: 'none'}}>
            <div className="trip-img-wrapper">
              <img src={tripImg1} alt="Chuyến đi Bà Đen" />
              <span className="badge-status badge-full">Sắp đầy</span>
            </div>
            <div className="trip-info">
              <h3 className="trip-title">Trekking núi Bà Đen đường cột điện</h3>
              <p className="trip-meta">📍 Tây Ninh • 📅 02/12 - 03/12</p>
              <div className="trip-footer">
                <div className="trip-organizer">
                  <div className="avatar-placeholder">L</div>
                  <span>Linh Trần</span>
                </div>
                <span className="trip-members">14/15 thành viên</span>
              </div>
            </div>
          </Link>
          {/* Trip 3 */}
          <Link to="/trips/1" className="trip-card" style={{textDecoration: 'none'}}>
            <div className="trip-img-wrapper">
              <img src={locImg3} alt="Chuyến đi Tà Năng" />
              <span className="badge-status badge-open">Đang mở</span>
            </div>
            <div className="trip-info">
              <h3 className="trip-title">Xuyên rừng Tà Năng - Phan Dũng 3N2D</h3>
              <p className="trip-meta">📍 Lâm Đồng • 📅 15/12 - 17/12</p>
              <div className="trip-footer">
                <div className="trip-organizer">
                  <div className="avatar-placeholder">T</div>
                  <span>Tuấn Anh</span>
                </div>
                <span className="trip-members">6/12 thành viên</span>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* SECTION 4: COMMUNITY */}
      <section className="section-container">
        <h2 className="section-title">Từ những người đã đi</h2>
        <div className="community-editorial">
          <div className="comm-main-article">
            <img src={communityImg} alt="Main article" />
            <div className="comm-content">
              <h3>Bí kíp sinh tồn và cắm trại an toàn trong rừng nhiệt đới</h3>
              <p className="comm-excerpt">Những kinh nghiệm xương máu từ chuyến đi rừng Cúc Phương mùa mưa. Từ việc chọn vị trí dựng lều đến cách xử lý côn trùng và thời tiết...</p>
              <span className="comm-author">Bởi Trần Hùng</span>
            </div>
          </div>
          <div className="comm-side-articles">
            <div className="comm-side-article">
              <img src={locImg2} alt="Side article 1" />
              <div className="comm-content">
                <h4>Đỉnh Pu Ta Leng - Thử thách cực đại cho đôi chân</h4>
                <span className="comm-author">Bởi Mai Lê</span>
              </div>
            </div>
            <div className="comm-side-article">
              <img src={tripImg2} alt="Side article 2" />
              <div className="comm-content">
                <h4>Danh sách vật dụng không thể thiếu khi trekking mùa đông</h4>
                <span className="comm-author">Bởi Cộng đồng Trekking</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: TRIP PLANNING */}
      <section className="section-container section-planning">
        <div className="planning-image">
          <img src={heroImg} alt="Planning a trip" />
        </div>
        <div className="planning-content">
          <h2 className="section-title">Một chuyến đi.<br/>Một kế hoạch rõ ràng.</h2>
          <ul className="planning-features">
            <li><strong>Lịch trình:</strong> Xây dựng timeline chi tiết cho từng ngày.</li>
            <li><strong>Vật dụng:</strong> Danh sách cần chuẩn bị và phân công rõ ràng.</li>
            <li><strong>Chi phí:</strong> Theo dõi và minh bạch mọi khoản đóng góp.</li>
            <li><strong>Thành viên:</strong> Quản lý vai trò và thông tin liên lạc nhanh chóng.</li>
          </ul>
          <Link to="/features/planning" className="ds-btn ds-btn-outline" style={{width: 'fit-content'}}>Xem cách lập kế hoạch</Link>
        </div>
      </section>

      {/* SECTION 6: FINAL CTA */}
      <section className="final-cta">
        <img src={locImg3} alt="Final CTA background" className="final-cta-bg" />
        <div className="final-cta-overlay"></div>
        <div className="final-cta-content">
          <h2>Chuyến đi tiếp theo của bạn bắt đầu từ đây.</h2>
          <Link to="/trips/create" className="ds-btn ds-btn-primary">Tạo chuyến đi</Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
