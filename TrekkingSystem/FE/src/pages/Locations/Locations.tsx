import { Link } from 'react-router-dom';
import './Locations.css';
import featuredImg from '../../assets/featured_location.png';
import locImg1 from '../../assets/home_location.png';
import locImg2 from '../../assets/home_loc_2.png';
import locImg3 from '../../assets/home_loc_3.png';
import locImg4 from '../../assets/home_hero.png';

const Locations = () => {
  return (
    <div className="locations-wrapper">
      {/* HEADER & FILTERS */}
      <section className="loc-explore-header">
        <div className="loc-explore-title">
          <h1>Khám phá những nơi đáng đi</h1>
          <p>Tìm một cung đường phù hợp với trải nghiệm bạn đang tìm kiếm.</p>
        </div>
        
        <div className="loc-explore-filters">
          <div className="search-bar">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <input type="text" placeholder="Tìm kiếm địa điểm..." />
          </div>
          
          <div className="filter-group">
            <select className="ds-select">
              <option value="">Khu vực</option>
              <option value="tay-bac">Tây Bắc</option>
              <option value="dong-bac">Đông Bắc</option>
              <option value="tay-nguyen">Tây Nguyên</option>
              <option value="dong-nam-bo">Đông Nam Bộ</option>
            </select>
            
            <select className="ds-select">
              <option value="">Độ khó</option>
              <option value="easy">Dễ</option>
              <option value="medium">Trung bình</option>
              <option value="hard">Khó</option>
            </select>
            
            <select className="ds-select">
              <option value="">Loại hình</option>
              <option value="trekking">Trekking</option>
              <option value="camping">Cắm trại</option>
              <option value="hiking">Leo núi</option>
            </select>
            
            <select className="ds-select">
              <option value="">Đánh giá</option>
              <option value="4+">Từ 4 sao</option>
              <option value="4.5+">Từ 4.5 sao</option>
            </select>
          </div>
        </div>
      </section>

      {/* FEATURED LOCATION */}
      <section className="featured-location">
        <div className="featured-img-wrapper">
          <img src={featuredImg} alt="Featured Location" />
          <div className="featured-overlay">
            <div className="featured-content">
              <span className="featured-badge">Địa điểm nổi bật tháng này</span>
              <h2>Tà Xùa - Thiên đường mây</h2>
              <p>Trải nghiệm cảm giác đứng trên biển mây cuồn cuộn giữa đại ngàn Tây Bắc. Một điểm đến không thể bỏ lỡ cho những ai đam mê vẻ đẹp hùng vĩ.</p>
              <Link to="/locations/1" className="ds-btn ds-btn-primary">Khám phá Tà Xùa</Link>
            </div>
          </div>
        </div>
      </section>

      {/* LOCATION GRID */}
      <section className="location-grid-section">
        <div className="grid-locations">
          {/* Card 1 */}
          <Link to="/locations/1" className="location-card" style={{textDecoration: 'none'}}>
            <div className="loc-img-wrapper">
              <img src={locImg2} alt="Tà Năng Phan Dũng" />
            </div>
            <div className="loc-info">
              <div className="loc-header">
                <h3>Tà Năng - Phan Dũng</h3>
                <span className="loc-rating">★ 4.8</span>
              </div>
              <p className="loc-meta">
                <span>Lâm Đồng</span>
                <span className="loc-dot">•</span>
                <span className="badge-difficulty badge-hard">Khó</span>
              </p>
              <p className="loc-desc">Cung đường trekking đẹp nhất Việt Nam đi qua 3 tỉnh.</p>
            </div>
          </Link>

          {/* Card 2 */}
          <Link to="/locations/1" className="location-card" style={{textDecoration: 'none'}}>
            <div className="loc-img-wrapper">
              <img src={locImg3} alt="Núi Bà Đen" />
            </div>
            <div className="loc-info">
              <div className="loc-header">
                <h3>Núi Bà Đen</h3>
                <span className="loc-rating">★ 4.7</span>
              </div>
              <p className="loc-meta">
                <span>Tây Ninh</span>
                <span className="loc-dot">•</span>
                <span className="badge-difficulty badge-medium">Trung bình</span>
              </p>
              <p className="loc-desc">Nóc nhà Đông Nam Bộ với nhiều cung đường đa dạng.</p>
            </div>
          </Link>

          {/* Card 3 */}
          <Link to="/locations/1" className="location-card" style={{textDecoration: 'none'}}>
            <div className="loc-img-wrapper">
              <img src={locImg1} alt="Bạch Mộc Lương Tử" />
            </div>
            <div className="loc-info">
              <div className="loc-header">
                <h3>Bạch Mộc Lương Tử</h3>
                <span className="loc-rating">★ 4.9</span>
              </div>
              <p className="loc-meta">
                <span>Lào Cai</span>
                <span className="loc-dot">•</span>
                <span className="badge-difficulty badge-hard">Khó</span>
              </p>
              <p className="loc-desc">Đỉnh núi hoang sơ với cảnh quan kỹ vĩ và biển mây.</p>
            </div>
          </Link>

          {/* Card 4 */}
          <Link to="/locations/1" className="location-card" style={{textDecoration: 'none'}}>
            <div className="loc-img-wrapper">
              <img src={locImg4} alt="Lảo Thẩn" />
            </div>
            <div className="loc-info">
              <div className="loc-header">
                <h3>Lảo Thẩn</h3>
                <span className="loc-rating">★ 4.6</span>
              </div>
              <p className="loc-meta">
                <span>Y Tý, Lào Cai</span>
                <span className="loc-dot">•</span>
                <span className="badge-difficulty badge-medium">Trung bình</span>
              </p>
              <p className="loc-desc">Thiên đường ngắm mây và hoàng hôn thơ mộng.</p>
            </div>
          </Link>

          {/* Card 5 */}
          <Link to="/locations/1" className="location-card" style={{textDecoration: 'none'}}>
            <div className="loc-img-wrapper">
              <img src={featuredImg} alt="Fansipan" />
            </div>
            <div className="loc-info">
              <div className="loc-header">
                <h3>Fansipan</h3>
                <span className="loc-rating">★ 4.9</span>
              </div>
              <p className="loc-meta">
                <span>Sapa, Lào Cai</span>
                <span className="loc-dot">•</span>
                <span className="badge-difficulty badge-hard">Khó</span>
              </p>
              <p className="loc-desc">Nóc nhà Đông Dương, thử thách vĩ đại của người yêu leo núi.</p>
            </div>
          </Link>

          {/* Card 6 */}
          <Link to="/locations/1" className="location-card" style={{textDecoration: 'none'}}>
            <div className="loc-img-wrapper">
              <img src={locImg2} alt="Bidoup Núi Bà" />
            </div>
            <div className="loc-info">
              <div className="loc-header">
                <h3>Bidoup Núi Bà</h3>
                <span className="loc-rating">★ 4.5</span>
              </div>
              <p className="loc-meta">
                <span>Lâm Đồng</span>
                <span className="loc-dot">•</span>
                <span className="badge-difficulty badge-medium">Trung bình</span>
              </p>
              <p className="loc-desc">Rừng nguyên sinh bạt ngàn với hệ sinh thái phong phú.</p>
            </div>
          </Link>
        </div>
        
        <div className="loc-load-more">
          <button className="ds-btn ds-btn-outline">Tải thêm địa điểm</button>
        </div>
      </section>
    </div>
  );
};

export default Locations;
