import { Link } from 'react-router-dom';
import './LocationDetail.css';
import heroImg from '../../assets/featured_location.png';
import tripImg1 from '../../assets/home_trip_1.png';
import tripImg2 from '../../assets/home_trip_2.png';

const LocationDetail = () => {
  return (
    <div className="loc-detail-wrapper">
      {/* HERO SECTION */}
      <section className="loc-detail-hero">
        <img src={heroImg} alt="Tà Xùa" className="hero-bg-img" />
        <div className="hero-overlay"></div>
        <div className="hero-content-wrapper">
          <div className="hero-badge badge-hard">Khó</div>
          <h1 className="hero-title">Tà Xùa</h1>
          <p className="hero-region">Sơn La, Việt Nam</p>
        </div>
      </section>

      {/* COMPACT METADATA */}
      <section className="loc-meta-bar">
        <div className="meta-item">
          <span className="meta-label">Độ khó</span>
          <span className="meta-value">Khó</span>
        </div>
        <div className="meta-item">
          <span className="meta-label">Đánh giá</span>
          <span className="meta-value">★ 4.9 (128)</span>
        </div>
        <div className="meta-item">
          <span className="meta-label">Loại hình</span>
          <span className="meta-value">Trekking, Săn mây</span>
        </div>
        <div className="meta-item">
          <span className="meta-label">Vị trí</span>
          <span className="meta-value">Bắc Yên, Sơn La</span>
        </div>
      </section>

      {/* 2-COLUMN CONTENT */}
      <section className="loc-content-section">
        <div className="loc-main-content">
          <div className="loc-story">
            <h2>Thiên đường mây giữa đại ngàn</h2>
            <p>Tà Xùa là một xã vùng cao thuộc huyện Bắc Yên, tỉnh Sơn La, nổi tiếng với những biển mây cuồn cuộn vào sáng sớm. Hành trình chinh phục Tà Xùa không chỉ là một chuyến trekking thông thường, mà là một cuộc phiêu lưu thực sự để khám phá giới hạn của bản thân.</p>
            <p>Đường lên Tà Xùa khá hiểm trở với con đường đất đá ngoằn ngoèo, đặc biệt là đoạn "Sống lưng khủng long" huyền thoại. Tuy nhiên, khi vượt qua mọi khó khăn và đứng trên đỉnh núi nhìn ngắm biển mây trải dài vô tận dưới ánh bình minh, mọi mệt mỏi sẽ tan biến.</p>
            
            <h3>Trải nghiệm nổi bật</h3>
            <ul>
              <li>Săn biển mây cuồn cuộn vào sáng sớm tại "Sống lưng khủng long".</li>
              <li>Khám phá khu rừng nguyên sinh với thảm thực vật phong phú.</li>
              <li>Cắm trại qua đêm và ngắm bầu trời đầy sao.</li>
              <li>Thưởng thức đặc sản vùng cao và giao lưu văn hóa với người dân bản địa.</li>
            </ul>

            <h3>Lưu ý quan trọng</h3>
            <p>Thời điểm lý tưởng nhất để săn mây là từ tháng 10 đến tháng 4 năm sau. Nhiệt độ về đêm trên núi rất thấp, cần chuẩn bị áo ấm đầy đủ. Đường lên "Sống lưng khủng long" rất hẹp và gió mạnh, tuyệt đối cẩn thận và tuân thủ hướng dẫn của leader.</p>
          </div>

          <hr className="ds-divider" />

          {/* REVIEWS SECTION */}
          <div className="loc-reviews-section">
            <h2>Đánh giá từ cộng đồng</h2>
            
            <div className="reviews-summary">
              <div className="rating-overview">
                <span className="rating-score">4.9</span>
                <span className="rating-stars">★★★★★</span>
                <span className="rating-count">Dựa trên 128 đánh giá</span>
              </div>
              <div className="rating-bars">
                <div className="rating-bar-row">
                  <span>5 sao</span>
                  <div className="bar-track"><div className="bar-fill" style={{width: '90%'}}></div></div>
                </div>
                <div className="rating-bar-row">
                  <span>4 sao</span>
                  <div className="bar-track"><div className="bar-fill" style={{width: '8%'}}></div></div>
                </div>
                <div className="rating-bar-row">
                  <span>3 sao</span>
                  <div className="bar-track"><div className="bar-fill" style={{width: '2%'}}></div></div>
                </div>
                <div className="rating-bar-row">
                  <span>2 sao</span>
                  <div className="bar-track"><div className="bar-fill" style={{width: '0%'}}></div></div>
                </div>
                <div className="rating-bar-row">
                  <span>1 sao</span>
                  <div className="bar-track"><div className="bar-fill" style={{width: '0%'}}></div></div>
                </div>
              </div>
            </div>

            <div className="review-cards">
              <div className="review-card">
                <div className="review-header">
                  <div className="review-author">
                    <div className="avatar">T</div>
                    <div>
                      <strong>Trần Nam</strong>
                      <span className="review-date">12 tháng 10, 2026</span>
                    </div>
                  </div>
                  <span className="review-stars">★★★★★</span>
                </div>
                <p>Một chuyến đi không thể tuyệt vời hơn! May mắn săn được biển mây siêu đỉnh. Đoạn sống lưng khủng long hơi đáng sợ lúc gió lớn nhưng rất đáng để thử thách bản thân. Khuyên mọi người nên chuẩn bị giày bám tốt.</p>
              </div>

              <div className="review-card">
                <div className="review-header">
                  <div className="review-author">
                    <div className="avatar">L</div>
                    <div>
                      <strong>Linh Đan</strong>
                      <span className="review-date">05 tháng 10, 2026</span>
                    </div>
                  </div>
                  <span className="review-stars">★★★★★</span>
                </div>
                <p>Cảnh quan quá đẹp, như chốn bồng lai. Tuy nhiên đường đi từ thị trấn Bắc Yên lên khá xóc và bụi, nếu đi xe máy cần tay lái cứng. Sáng sớm cực lạnh nên mang đủ áo ấm.</p>
              </div>
            </div>

            <div className="review-actions">
              <button className="ds-btn ds-btn-outline" style={{width: 'auto'}}>Viết đánh giá</button>
            </div>
          </div>

          <hr className="ds-divider" />

          {/* RELATED TRIPS */}
          <div className="loc-related-trips">
            <h2>Chuyến đi sắp tới tại Tà Xùa</h2>
            <div className="grid-trips-related">
              <Link to="/trips/1" className="trip-card" style={{textDecoration: 'none'}}>
                <div className="trip-img-wrapper">
                  <img src={tripImg2} alt="Chuyến đi Tà Xùa" />
                  <span className="badge-status badge-open">Đang mở</span>
                </div>
                <div className="trip-info">
                  <h3 className="trip-title">Săn mây Tà Xùa cuối tuần</h3>
                  <p className="trip-meta">📅 24/11 - 26/11</p>
                  <div className="trip-footer">
                    <div className="trip-organizer">
                      <div className="avatar">H</div>
                      <span>Hoàng Nguyễn</span>
                    </div>
                    <span className="trip-members">4/10 thành viên</span>
                  </div>
                </div>
              </Link>

              <Link to="/trips/1" className="trip-card" style={{textDecoration: 'none'}}>
                <div className="trip-img-wrapper">
                  <img src={tripImg1} alt="Chuyến đi Tà Xùa" />
                  <span className="badge-status badge-full">Sắp đầy</span>
                </div>
                <div className="trip-info">
                  <h3 className="trip-title">Tà Xùa - Trekking và Cắm trại</h3>
                  <p className="trip-meta">📅 01/12 - 03/12</p>
                  <div className="trip-footer">
                    <div className="trip-organizer">
                      <div className="avatar">T</div>
                      <span>Tuấn Phạm</span>
                    </div>
                    <span className="trip-members">14/15 thành viên</span>
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </div>

        {/* SIDEBAR */}
        <aside className="loc-sidebar">
          <div className="sidebar-card sticky-sidebar">
            <h3>Thông tin địa điểm</h3>
            <ul className="sidebar-facts">
              <li>
                <span className="fact-label">Độ cao</span>
                <span className="fact-value">2,865m</span>
              </li>
              <li>
                <span className="fact-label">Mùa đẹp nhất</span>
                <span className="fact-value">Tháng 10 - Tháng 4</span>
              </li>
              <li>
                <span className="fact-label">Thời gian đi</span>
                <span className="fact-value">2 - 3 ngày</span>
              </li>
              <li>
                <span className="fact-label">Mạng di động</span>
                <span className="fact-value">Yếu / Không có</span>
              </li>
            </ul>
            <div className="sidebar-cta">
              <p>Bạn đã sẵn sàng cho chuyến đi?</p>
              <Link to="/trips" className="ds-btn ds-btn-primary">Xem chuyến đi tại đây</Link>
            </div>
          </div>
        </aside>
      </section>
    </div>
  );
};

export default LocationDetail;
