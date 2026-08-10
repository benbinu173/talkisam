import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="auth-wrap">
      <div style={{ width: "100%", maxWidth: 460, textAlign: "center" }}>
        <h1>Talkisam</h1>
        <p className="text-muted">Staff management portal</p>

        <div className="choice-grid">
          <Link to="/admin/login" className="card choice">
            <div className="icon">🛡️</div>
            <h3>Super Admin</h3>
            <p className="text-muted" style={{ margin: 0, fontSize: "0.85rem" }}>
              Manage staff
            </p>
          </Link>

          <Link to="/staff/login" className="card choice">
            <div className="icon">👤</div>
            <h3>Staff</h3>
            <p className="text-muted" style={{ margin: 0, fontSize: "0.85rem" }}>
              View your details
            </p>
          </Link>
        </div>
      </div>
    </div>
  );
}
