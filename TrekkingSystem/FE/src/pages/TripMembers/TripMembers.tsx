import React from 'react';
import './TripMembers.css';

const TripMembers = () => {
  return (
    <div className="trip-members-wrapper">
      <header className="members-header-section">
        <div className="members-header-content">
          <h1>Thành viên chuyến đi</h1>
          <p className="trip-subtitle">Săn mây Tà Xùa cuối tuần</p>
          
          <div className="members-stats">
            <div className="stat-item">
              <span className="stat-value">4</span>
              <span className="stat-label">Tổng thành viên</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">6</span>
              <span className="stat-label">Chỗ trống còn lại</span>
            </div>
            <div className="stat-item stat-organizer">
              <span className="stat-value">Hoàng Nguyễn</span>
              <span className="stat-label">Người tổ chức</span>
            </div>
          </div>
        </div>
      </header>

      <main className="members-main-content">
        <section className="members-section">
          <h2>Yêu cầu tham gia (2)</h2>
          
          <div className="request-list">
            {/* Request 1 */}
            <div className="request-card">
              <div className="user-info">
                <div className="avatar avatar-req1">P</div>
                <div className="user-details">
                  <span className="user-name">Phạm Quỳnh</span>
                  <span className="req-date">2 giờ trước</span>
                </div>
              </div>
              <p className="req-message">
                "Chào Hoàng, mình chưa có nhiều kinh nghiệm trekking nhưng thể lực khá tốt (hay chạy bộ). Rất mong được tham gia cùng team nhé!"
              </p>
              <div className="req-actions">
                <button className="ds-btn ds-btn-outline btn-reject">Từ chối</button>
                <button className="ds-btn ds-btn-primary btn-accept">Chấp nhận</button>
              </div>
            </div>

            {/* Request 2 */}
            <div className="request-card">
              <div className="user-info">
                <div className="avatar avatar-req2">V</div>
                <div className="user-details">
                  <span className="user-name">Vũ Dũng</span>
                  <span className="req-date">Hôm qua</span>
                </div>
              </div>
              <p className="req-message">
                "Mình có sẵn 1 lều 4 người và bộ đồ nấu ăn dã ngoại. Đã từng đi Tà Xùa 1 lần rồi."
              </p>
              <div className="req-actions">
                <button className="ds-btn ds-btn-outline btn-reject">Từ chối</button>
                <button className="ds-btn ds-btn-primary btn-accept">Chấp nhận</button>
              </div>
            </div>
          </div>
        </section>

        <hr className="ds-divider-small" />

        <section className="members-section">
          <h2>Thành viên (4)</h2>
          
          <div className="member-list">
            {/* Member 1 (Organizer) */}
            <div className="member-row organizer-row">
              <div className="user-info">
                <div className="avatar avatar-org">H</div>
                <div className="user-details">
                  <span className="user-name">Hoàng Nguyễn <span className="role-dot">•</span> <span className="role-text">Người tổ chức</span></span>
                  <span className="joined-date">Đã tham gia 20/11</span>
                </div>
              </div>
              <div className="member-status">
                <span className="badge-status badge-success">Đã xác nhận</span>
              </div>
            </div>

            {/* Member 2 */}
            <div className="member-row">
              <div className="user-info">
                <div className="avatar avatar-alt1">T</div>
                <div className="user-details">
                  <span className="user-name">Trần Tuấn</span>
                  <span className="joined-date">Đã tham gia 22/11</span>
                </div>
              </div>
              <div className="member-status">
                <span className="badge-status badge-success">Đã xác nhận</span>
              </div>
            </div>

            {/* Member 3 */}
            <div className="member-row">
              <div className="user-info">
                <div className="avatar avatar-alt2">M</div>
                <div className="user-details">
                  <span className="user-name">Mai Linh</span>
                  <span className="joined-date">Đã tham gia 22/11</span>
                </div>
              </div>
              <div className="member-status">
                <span className="badge-status badge-pending">Chờ đóng phí</span>
              </div>
            </div>

            {/* Member 4 */}
            <div className="member-row">
              <div className="user-info">
                <div className="avatar avatar-alt3">L</div>
                <div className="user-details">
                  <span className="user-name">Lê Vũ</span>
                  <span className="joined-date">Đã tham gia 23/11</span>
                </div>
              </div>
              <div className="member-status">
                <span className="badge-status badge-success">Đã xác nhận</span>
              </div>
            </div>

          </div>
        </section>
      </main>
    </div>
  );
};

export default TripMembers;
