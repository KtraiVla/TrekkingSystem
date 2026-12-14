import { Outlet, Link } from 'react-router-dom';
import './MainLayout.css';

const MainLayout = () => {
  return (
    <div className="layout-container">
      <nav className="navbar glass-panel">
        <div className="logo">
          <Link to="/">TrekkingSystem</Link>
        </div>
        <div className="nav-links">
          <Link to="/locations">Khám phá</Link>
          <Link to="/trips">Chuyến đi</Link>
          <Link to="/trips/create">Tạo chuyến đi</Link>
          <Link to="/login" className="btn-primary">Đăng nhập</Link>
        </div>
      </nav>
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
};

export default MainLayout;
