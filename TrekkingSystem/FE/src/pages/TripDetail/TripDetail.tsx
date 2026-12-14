import { Link } from 'react-router-dom';
import './TripDetail.css';
import heroImg from '../../assets/home_trip_2.png';

const TripDetail = () => {
  return (
    <div className="trip-detail-wrapper">
      <div className="trip-detail-hero">
        <img src={heroImg} alt="Trip Background" />
      </div>

      <div className="trip-detail-content-section">
        <div className="trip-main-content">
          <div className="trip-header-info">
            <span className="badge-status badge-open" style={{position: 'relative', top: 'auto', left: 'auto', display: 'inline-block', marginBottom: '16px'}}>Đang mở</span>
            <h1>Săn mây Tà Xùa cuối tuần</h1>
            <p className="trip-meta-large">📍 Tà Xùa, Sơn La &nbsp; • &nbsp; 📅 24/11/2026 - 26/11/2026</p>
          </div>

          <div className="trip-organizer-box">
            <div className="org-profile">
              <div className="avatar org-avatar">H</div>
              <div className="org-info">
                <p className="org-label">Được tổ chức bởi</p>
                <p className="org-name">Hoàng Nguyễn</p>
              </div>
            </div>
            <button className="ds-btn ds-btn-outline btn-contact">Liên hệ</button>
          </div>

          <div className="trip-description">
            <h2>Về chuyến đi này</h2>
            <p>Chào mọi người, mình đang lên kế hoạch đi săn mây Tà Xùa vào cuối tuần này. Chuyến đi mang tính chất thư giãn, cắm trại, ngắm cảnh là chính, không đòi hỏi thể lực quá cao nhưng cần tinh thần đồng đội và chịu khó một chút do đường lên Sống lưng khủng long khá gió.</p>
            <p>Mọi chi phí sẽ được share đều (campuchia). Đồ đạc cắm trại mình đã có sẵn 2 lều to, ai có thêm lều thì mang theo nhé. Phương tiện di chuyển từ Hà Nội lên Bắc Yên là xe khách, sau đó thuê xe máy đi lên Tà Xùa.</p>
          </div>

          <hr className="ds-divider" />

          <div className="trip-itinerary">
            <h2>Lịch trình dự kiến</h2>
            <div className="itinerary-day">
              <div className="day-marker">Ngày 1</div>
              <div className="day-content">
                <h3>Di chuyển Hà Nội - Bắc Yên</h3>
                <p>20:00 tập trung tại bến xe Mỹ Đình, lên xe khách giường nằm đi Bắc Yên. Ngủ đêm trên xe.</p>
              </div>
            </div>
            <div className="itinerary-day">
              <div className="day-marker">Ngày 2</div>
              <div className="day-content">
                <h3>Bắc Yên - Tà Xùa - Cắm trại</h3>
                <p>Sáng sớm tới Bắc Yên, thuê xe máy di chuyển lên Tà Xùa. Ăn sáng tại trung tâm xã. Chiều di chuyển ra Sống lưng khủng long, dựng trại, nướng BBQ và giao lưu.</p>
              </div>
            </div>
            <div className="itinerary-day">
              <div className="day-marker">Ngày 3</div>
              <div className="day-content">
                <h3>Săn mây - Về Hà Nội</h3>
                <p>Dậy sớm đón bình minh, săn mây. Chụp ảnh, dọn dẹp khu cắm trại. Trưa rút về Bắc Yên trả xe, chiều lên xe khách về lại Hà Nội.</p>
              </div>
            </div>
          </div>
        </div>

        <aside className="trip-sidebar">
          <div className="sidebar-card sticky-sidebar">
            <div className="sidebar-budget">
              <span className="budget-label">Ngân sách dự kiến</span>
              <span className="budget-val">~ 1,500,000 VNĐ</span>
              <span className="budget-note">Share cost 100%</span>
            </div>
            
            <hr className="ds-divider-small" />

            <div className="sidebar-members">
              <div className="members-header">
                <span className="members-label">Thành viên tham gia</span>
                <span className="members-count">4 / 10</span>
              </div>
              <div className="members-avatars">
                <div className="avatar" title="Hoàng Nguyễn">H</div>
                <div className="avatar avatar-alt1" title="Trần Tuấn">T</div>
                <div className="avatar avatar-alt2" title="Mai Linh">M</div>
                <div className="avatar avatar-alt3" title="Lê Vũ">L</div>
                <div className="avatar avatar-empty">+6</div>
              </div>
            </div>

            <button className="ds-btn ds-btn-primary btn-join">Tham gia chuyến đi</button>
            
            <div className="sidebar-share">
              <button className="btn-text">Chia sẻ chuyến đi</button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default TripDetail;
