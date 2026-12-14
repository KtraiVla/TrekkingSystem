import { Link } from 'react-router-dom';
import './Register.css';
import registerHero from '../../assets/trekking_register.png';

const Register = () => {
  return (
    <div className="auth-split-layout">
      {/* Left: Large Authentic Image */}
      <div className="auth-image-pane">
        <img src={registerHero} alt="Group of friends trekking" className="auth-hero-img" />
      </div>

      {/* Right: Registration Form */}
      <div className="auth-form-pane">
        <div className="auth-form-container">
          <Link to="/" className="auth-back-link">← Về trang chủ</Link>
          
          <div className="auth-header">
            <h2>Bắt đầu hành trình của bạn.</h2>
          </div>
          
          <form className="auth-form-content">
            <div className="form-group">
              <label>Họ tên</label>
              <input type="text" placeholder="Nhập họ và tên" />
            </div>

            <div className="form-group">
              <label>Email</label>
              <input type="email" placeholder="Nhập email" />
            </div>
            
            <div className="form-group">
              <label>Số điện thoại</label>
              <input type="tel" placeholder="Nhập số điện thoại" />
            </div>

            <div className="form-group">
              <label>Mật khẩu</label>
              <input type="password" placeholder="Nhập mật khẩu" />
            </div>

            <div className="form-group">
              <label>Xác nhận mật khẩu</label>
              <input type="password" placeholder="Nhập lại mật khẩu" />
            </div>
            
            <div className="auth-actions">
              <button type="button" className="ds-btn ds-btn-primary">Tạo tài khoản</button>
            </div>
          </form>

          <div className="auth-footer">
            Đã có tài khoản? <Link to="/login">Đăng nhập</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
