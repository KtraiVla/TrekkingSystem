import { Link } from 'react-router-dom';
import './Login.css';
import trekkingHero from '../../assets/trekking_login.png';

const Login = () => {
  return (
    <div className="login-split-layout">
      {/* Left: Large Authentic Image */}
      <div className="login-image-pane">
        <img src={trekkingHero} alt="Trekking in the wild" className="login-hero-img" />
      </div>

      {/* Right: Minimal Form */}
      <div className="login-form-pane">
        <div className="login-form-container">
          <Link to="/" className="login-back-link">← Về trang chủ</Link>
          
          <div className="login-header">
            <h2>Chào mừng trở lại.</h2>
            <p>Tiếp tục hành trình của bạn.</p>
          </div>
          
          <form className="login-form-content">
            <div className="form-group">
              <label>Email</label>
              <input type="email" placeholder="Nhập email" />
            </div>
            
            <div className="form-group">
              <label>Mật khẩu</label>
              <input type="password" placeholder="Nhập mật khẩu" />
            </div>
            
            <div className="form-actions">
              <button type="button" className="ds-btn ds-btn-primary">Đăng nhập</button>
              <Link to="/register" className="ds-btn ds-btn-secondary">Đăng ký tài khoản</Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
