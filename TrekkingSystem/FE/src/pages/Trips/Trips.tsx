import { Link } from 'react-router-dom';
import './Trips.css';
import tripImg1 from '../../assets/home_trip_1.png';
import tripImg2 from '../../assets/home_trip_2.png';
import locImg3 from '../../assets/home_loc_3.png';
import heroImg from '../../assets/home_hero.png';

const Trips = () => {
  return (
    <div className="trips-wrapper">
      <section className="trips-header">
        <div className="trips-title-wrapper">
          <h1>Tìm bạn đồng hành</h1>
          <p>Khám phá những chuyến đi đang mở và tham gia cùng những người có chung đam mê.</p>
        </div>
        
        <div className="trips-filters">
          <div className="search-bar">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <input type="text" placeholder="Tìm kiếm điểm đến hoặc tên chuyến đi..." />
          </div>
          
          <div className="filter-group">
            <select className="ds-select">
              <option value="">Trạng thái</option>
              <option value="open">Đang mở</option>
              <option value="full">Sắp đầy</option>
            </select>
            
            <select className="ds-select">
              <option value="">Thời gian</option>
              <option value="this-month">Tháng này</option>
              <option value="next-month">Tháng sau</option>
            </select>
          </div>
        </div>
      </section>

      <section className="trips-grid-section">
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
                  <div className="avatar">H</div>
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
                  <div className="avatar">L</div>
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
                  <div className="avatar">T</div>
                  <span>Tuấn Anh</span>
                </div>
                <span className="trip-members">6/12 thành viên</span>
              </div>
            </div>
          </Link>

          {/* Trip 4 */}
          <Link to="/trips/1" className="trip-card" style={{textDecoration: 'none'}}>
            <div className="trip-img-wrapper">
              <img src={heroImg} alt="Chuyến đi Bạch Mộc" />
              <span className="badge-status badge-open">Đang mở</span>
            </div>
            <div className="trip-info">
              <h3 className="trip-title">Chinh phục đỉnh Bạch Mộc Lương Tử</h3>
              <p className="trip-meta">📍 Lào Cai • 📅 20/12 - 23/12</p>
              <div className="trip-footer">
                <div className="trip-organizer">
                  <div className="avatar">D</div>
                  <span>Duy Mạnh</span>
                </div>
                <span className="trip-members">2/8 thành viên</span>
              </div>
            </div>
          </Link>
        </div>
        
        <div className="trips-create-cta">
          <p>Không tìm thấy chuyến đi phù hợp?</p>
          <Link to="/trips/create" className="ds-btn ds-btn-outline">Tạo chuyến đi của riêng bạn</Link>
        </div>
      </section>
    </div>
  );
};

export default Trips;
