import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { logout } from "../auth";

export default function StaffDashboard() {
  const navigate = useNavigate();
  const [me, setMe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [saving, setSaving] = useState(false);

  const loadMe = async () => {
    try {
      const { data } = await api.get("/staff/me/details");
      setMe(data);
      setName(data.name);
      setRole(data.role || "");
    } catch (err) {
      setError(err.response?.data?.message || "Could not load your details");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMe();
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setSaving(true);
    try {
      const { data } = await api.put("/staff/me/details", { name, role });
      setMe(data);
      setEditing(false);
      setSuccess("Your details were updated");
    } catch (err) {
      setError(err.response?.data?.message || "Could not save");
    } finally {
      setSaving(false);
    }
  };

  const cancelEdit = () => {
    setName(me.name);
    setRole(me.role || "");
    setEditing(false);
    setError("");
  };

  const handleLogout = () => {
    logout();
    navigate("/staff/login");
  };

  if (loading) return <div className="page empty">Loading…</div>;

  return (
    <div className="page">
      <div className="topbar">
        <div>
          <h1>My Profile</h1>
          <div className="sub">Staff dashboard</div>
        </div>
        <button className="btn btn-secondary" onClick={handleLogout}>
          Logout
        </button>
      </div>

      {error && <div className="msg msg-error">{error}</div>}
      {success && <div className="msg msg-success">{success}</div>}

      <div className="card" style={{ maxWidth: 460 }}>
        {!editing ? (
          <>
            <div className="field">
              <label>Name</label>
              <div>{me.name}</div>
            </div>
            <div className="field">
              <label>Email</label>
              <div className="text-muted">{me.email}</div>
            </div>
            <div className="field">
              <label>Role</label>
              <div>{me.role || <span className="text-muted">—</span>}</div>
            </div>
            <button className="btn" onClick={() => setEditing(true)}>
              Edit details
            </button>
          </>
        ) : (
          <form onSubmit={handleSave}>
            <div className="field">
              <label>Name</label>
              <input value={name} onChange={(e) => setName(e.target.value)} required />
            </div>
            <div className="field">
              <label>Email</label>
              <input value={me.email} disabled />
            </div>
            <div className="field">
              <label>Role</label>
              <input value={role} onChange={(e) => setRole(e.target.value)} />
            </div>
            <div style={{ display: "flex", gap: "0.5rem" }}>
              <button className="btn" disabled={saving}>
                {saving ? "Saving…" : "Save"}
              </button>
              <button type="button" className="btn btn-secondary" onClick={cancelEdit}>
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
