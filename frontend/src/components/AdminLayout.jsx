import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { selectUser, logout } from "../features/authSlice";
import "../pages/Admin/Admin.css";

function AdminLayout() {
  const user = useSelector(selectUser);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const section = pathname.split("/").filter(Boolean)[1];
  const pageName = section ? section[0].toUpperCase() + section.slice(1) : "Dashboard";

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <div className="admin-wrapper">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="admin-sidebar-header">
          <div className="admin-brand-mark">N</div>
          <div>
            <h2>NexCart</h2>
            <span className="admin-brand-caption">STORE ADMIN</span>
          </div>
        </div>
        <nav className="admin-nav" aria-label="Store administration">
          <NavLink
            to="/admin"
            end
            className={({ isActive }) => `admin-nav-item ${isActive ? "active" : ""}`}
          >
            <span className="admin-nav-icon" aria-hidden="true">▦</span> Dashboard
          </NavLink>
          <NavLink
            to="/admin/products"
            className={({ isActive }) => `admin-nav-item ${isActive ? "active" : ""}`}
          >
            <span className="admin-nav-icon" aria-hidden="true">▣</span> Products
          </NavLink>
          <NavLink
            to="/admin/categories"
            className={({ isActive }) => `admin-nav-item ${isActive ? "active" : ""}`}
          >
            <span className="admin-nav-icon" aria-hidden="true">◫</span> Categories
          </NavLink>
          <NavLink
            to="/admin/orders"
            className={({ isActive }) => `admin-nav-item ${isActive ? "active" : ""}`}
          >
            <span className="admin-nav-icon" aria-hidden="true">▤</span> Orders
          </NavLink>
          <NavLink
            to="/admin/users"
            className={({ isActive }) => `admin-nav-item ${isActive ? "active" : ""}`}
          >
            <span className="admin-nav-icon" aria-hidden="true">♙</span> Users
          </NavLink>
          <NavLink
            to="/admin/banners"
            className={({ isActive }) => `admin-nav-item ${isActive ? "active" : ""}`}
          >
            <span className="admin-nav-icon" aria-hidden="true">▧</span> Banners
          </NavLink>
        </nav>
        <div className="admin-sidebar-footer">
          <Link className="btn-store-link" to="/">↗ <span>View storefront</span></Link>
        </div>
      </aside>

      {/* Main Container */}
      <div className="admin-main">
        {/* Top Header */}
        <header className="admin-header">
          <div>
            <span className="admin-header-kicker">NexCart / Admin</span>
            <h1>{pageName}</h1>
          </div>
          <div className="admin-user-profile">
            <span className="admin-user-avatar" aria-hidden="true">
              {(user?.name || "A").trim().charAt(0).toUpperCase()}
            </span>
            <span className="admin-user-details">
              <strong>{user?.name || "Admin"}</strong>
              <span className="admin-user-badge">{user?.role || "admin"}</span>
            </span>
            <button type="button" className="btn-admin-header-logout" onClick={handleLogout}>
              Log out
            </button>
          </div>
        </header>

        {/* Dynamic Page Content */}
        <main className="admin-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;