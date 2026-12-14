import React from 'react';
import { Link } from 'react-router-dom';
import './TripWorkspace.css';
import heroImg from '../../assets/home_trip_2.png';

const TripWorkspace = () => {
  return (
    <div className="workspace-wrapper">
      <header className="workspace-header">
        <div className="header-container">
          <div className="header-thumb">
            <img src={heroImg} alt="Trip Thumbnail" />
          </div>
          <div className="header-info">
            <span className="badge-status badge-planning">Đang lên kế hoạch</span>
            <h1>Săn mây Tà Xùa cuối tuần</h1>
            <p className="trip-meta-large">📍 Tà Xùa, Sơn La &nbsp; • &nbsp; 📅 24/11 - 26/11</p>
          </div>
        </div>
        <nav className="workspace-nav">
          <div className="nav-container">
            <Link to="#" className="nav-tab active">Tổng quan</Link>
            <Link to="#" className="nav-tab">Lịch trình</Link>
            <Link to="#" className="nav-tab">Vật dụng</Link>
            <Link to="#" className="nav-tab">Chi phí</Link>
            <Link to="/trips/1/members" className="nav-tab">Thành viên</Link>
          </div>
        </nav>
      </header>

      <main className="workspace-main">
        <div className="main-container">
          
          <section className="notebook-section progress-section">
            <h2 className="notebook-heading">Tiến độ chuẩn bị</h2>
            <div className="progress-list">
              <div className="progress-item">
                <div className="progress-labels">
                  <span className="p-label">Lịch trình</span>
                  <span className="p-val">70%</span>
                </div>
                <div className="progress-bar-bg">
                  <div className="progress-bar-fill" style={{ width: '70%' }}></div>
                </div>
              </div>
              <div className="progress-item">
                <div className="progress-labels">
                  <span className="p-label">Vật dụng chung</span>
                  <span className="p-val">50%</span>
                </div>
                <div className="progress-bar-bg">
                  <div className="progress-bar-fill" style={{ width: '50%' }}></div>
                </div>
              </div>
              <div className="progress-item">
                <div className="progress-labels">
                  <span className="p-label">Thành viên</span>
                  <span className="p-val">8/10</span>
                </div>
                <div className="progress-bar-bg">
                  <div className="progress-bar-fill" style={{ width: '80%' }}></div>
                </div>
              </div>
            </div>
          </section>

          <div className="notebook-grid">
            {/* Itinerary Summary */}
            <section className="notebook-section">
              <h2 className="notebook-heading">Lịch trình sắp tới</h2>
              <div className="notebook-content-box">
                <div className="upcoming-item">
                  <span className="up-time">20:00 - 24/11</span>
                  <div className="up-desc">
                    <strong>Tập trung & Di chuyển</strong>
                    <p>Bến xe Mỹ Đình, lên xe đi Bắc Yên.</p>
                  </div>
                </div>
                <div className="upcoming-item">
                  <span className="up-time">06:00 - 25/11</span>
                  <div className="up-desc">
                    <strong>Thuê xe máy & Ăn sáng</strong>
                    <p>Tại trung tâm xã Bắc Yên.</p>
                  </div>
                </div>
              </div>
              <Link to="#" className="notebook-link">Xem chi tiết lịch trình ↗</Link>
            </section>

            {/* Packing Summary */}
            <section className="notebook-section">
              <h2 className="notebook-heading">Vật dụng cần chuẩn bị</h2>
              <ul className="notebook-list">
                <li className="checked">Lều 4 người (x2) - <em>Đã chuẩn bị bởi Hoàng</em></li>
                <li className="checked">Bếp gas mini - <em>Đã chuẩn bị bởi Tuấn</em></li>
                <li>Thịt nướng BBQ 3kg - <em>Chưa phân công</em></li>
                <li>Than củi, cồn - <em>Chưa phân công</em></li>
                <li>Bộ y tế cơ bản - <em>Đã chuẩn bị bởi Linh</em></li>
              </ul>
              <Link to="#" className="notebook-link">Quản lý danh sách vật dụng ↗</Link>
            </section>
          </div>

          <div className="notebook-grid">
            {/* Expense Summary */}
            <section className="notebook-section">
              <h2 className="notebook-heading">Tóm tắt chi phí</h2>
              <div className="expense-summary">
                <div className="exp-row">
                  <span>Tổng ngân sách (dự kiến):</span>
                  <strong>15,000,000 VNĐ</strong>
                </div>
                <div className="exp-row">
                  <span>Đã thu (Quỹ):</span>
                  <strong>8,000,000 VNĐ</strong>
                </div>
                <div className="exp-row">
                  <span>Đã chi tiêu:</span>
                  <strong>3,500,000 VNĐ</strong>
                </div>
                <div className="exp-balance">
                  <span>Số dư quỹ:</span>
                  <span className="balance-val">4,500,000 VNĐ</span>
                </div>
              </div>
              <Link to="#" className="notebook-link">Mở sổ thu chi ↗</Link>
            </section>

            {/* Member Summary */}
            <section className="notebook-section">
              <h2 className="notebook-heading">Đội hình (8)</h2>
              <div className="members-avatars-large">
                <div className="avatar" title="Hoàng (Organizer)" style={{backgroundColor: '#17231C'}}>H</div>
                <div className="avatar avatar-alt1" title="Tuấn">T</div>
                <div className="avatar avatar-alt2" title="Linh">L</div>
                <div className="avatar avatar-alt3" title="Mạnh">M</div>
                <div className="avatar avatar-alt1" title="Duy">D</div>
                <div className="avatar avatar-alt2" title="Hương">H</div>
                <div className="avatar avatar-alt3" title="Quyên">Q</div>
                <div className="avatar avatar-req1" title="Bình">B</div>
                <div className="avatar avatar-empty">+2 chỗ</div>
              </div>
              <Link to="/trips/1/members" className="notebook-link">Quản lý thành viên ↗</Link>
            </section>
          </div>

        </div>
      </main>
    </div>
  );
};

export default TripWorkspace;
