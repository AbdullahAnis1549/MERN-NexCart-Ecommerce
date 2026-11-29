import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import {
  fetchDashboardStats,
  selectDashboardStats,
  selectAdminLoading,
  selectAdminError,
} from "../../features/adminSlice";

const number = new Intl.NumberFormat("en-PK");
const money = new Intl.NumberFormat("en-PK", { style: "currency", currency: "PKR", minimumFractionDigits: 0, maximumFractionDigits: 2 });

function AdminDashboard() {
  const dispatch = useDispatch();
  const stats = useSelector(selectDashboardStats);
  const loading = useSelector(selectAdminLoading);
  const error = useSelector(selectAdminError);

  useEffect(() => {
    dispatch(fetchDashboardStats());
  }, [dispatch]);

  if (error) {
    return (
      <div className="admin-state admin-state-error" role="alert">
        <p>{error}</p>
        <button className="btn-secondary" onClick={() => dispatch(fetchDashboardStats())}>
          Try again
        </button>
      </div>
    );
  }
  if (loading || !stats) {
    return <div className="admin-state" role="status">Loading dashboard...</div>;
  }

  const { counts, ordersByStatus = {}, recentOrders = [], lowStockProducts = [] } = stats;
  const statuses = Object.entries(ordersByStatus);
  const orderCount = statuses.reduce((total, [, count]) => total + count, 0);

  return (
    <div>
      <div className="admin-page-intro">
        <h2>Store overview</h2>
        <Link to="/admin/orders" className="btn-primary">Manage orders</Link>
      </div>
      <section className="stats-grid" aria-label="Store totals">
        <article className="stat-card stat-card-green">
          <h3>Order value</h3>
          <p className="stat-value">{money.format(counts?.totalRevenue ?? 0)}</p>
          <span>Confirmed, shipped and delivered</span>
        </article>
        <article className="stat-card stat-card-blue">
          <h3>Orders</h3>
          <p className="stat-value">{number.format(counts?.totalOrders ?? 0)}</p>
          <Link to="/admin/orders">View orders <span aria-hidden="true">{"\u2192"}</span></Link>
        </article>
        <article className="stat-card stat-card-purple">
          <h3>Products</h3>
          <p className="stat-value">{number.format(counts?.totalProducts ?? 0)}</p>
          <Link to="/admin/products">Manage products <span aria-hidden="true">{"\u2192"}</span></Link>
        </article>
        <article className="stat-card stat-card-mint">
          <h3>Customers</h3>
          <p className="stat-value">{number.format(counts?.totalUsers ?? 0)}</p>
          <Link to="/admin/users">View customers <span aria-hidden="true">{"\u2192"}</span></Link>
        </article>
      </section>

      <section className="admin-card" aria-labelledby="admin-order-status">
        <div className="admin-card-header"><h3 id="admin-order-status">Orders by status</h3></div>
        <div className="status-grid">
          {statuses.map(([status, count]) => (
            <div key={status} className="status-card">
              <span className={"badge badge-" + status.toLowerCase()}>{status}</span>
              <div className="status-count">{number.format(count)}</div>
              <progress aria-label={status + " share of orders"} value={count} max={orderCount || 1} />
            </div>
          ))}
        </div>
      </section>

      {/* Low Stock Warning */}
      {lowStockProducts.length > 0 && (
        <div className="admin-card">
          <div className="admin-card-header">
            <h3>Low-stock products</h3>
            <Link to="/admin/products" className="btn-secondary">
              Manage Inventory
            </Link>
          </div>
          <div className="table-responsive">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Product Name</th>
                  <th>Stock Left</th>
                  <th>Price</th>
                </tr>
              </thead>
              <tbody>
                {lowStockProducts.map((p) => (
                  <tr key={p._id}>
                    <td><strong>{p.name}</strong></td>
                    <td><span className="badge badge-cancelled">{p.mainStock} remaining</span></td>
                    <td>{money.format(p.price)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Recent Orders */}
      <div className="admin-card">
        <div className="admin-card-header">
          <h3>Recent orders</h3>
          <Link to="/admin/orders" className="btn-secondary">
            View All Orders
          </Link>
        </div>
        <div className="table-responsive">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Total</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.length === 0 ? (
                <tr>
                  <td colSpan="5" style={{ textAlign: "center", color: "var(--admin-muted)" }}>
                    No recent orders found.
                  </td>
                </tr>
              ) : (
                recentOrders.map((order) => (
                  <tr key={order._id}>
                    <td>#{order._id.substring(order._id.length - 6).toUpperCase()}</td>
                    <td>{order.userId?.name || order.shippingAddress?.fullName || "Guest Customer"}</td>
                    <td><strong>{money.format(order.grandTotal ?? 0)}</strong></td>
                    <td>
                      <span className={`badge badge-${order.status?.toLowerCase()}`}>
                        {order.status}
                      </span>
                    </td>
                    <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;