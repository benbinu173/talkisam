import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { logout } from "../auth";
import StaffFormModal from "../components/StaffFormModal";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [staff, setStaff] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [modal, setModal] = useState(null); 

  const loadStaff = async () => {
    try {
      const { data } = await api.get("/staff");
      setStaff(data);
    } catch (err) {
      setError(err.response?.data?.message || "Could not load staff");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStaff();
  }, []);

  const handleSave = async ({ name, email, role }) => {
    if (modal?.staff?._id) {
      await api.put(`/staff/${modal.staff._id}`, { name, email, role });
    } else {
      await api.post("/staff", { name, email, role });
    }
    await loadStaff();
  };

  const handleDelete = async (member) => {
    if (!window.confirm(`Delete ${member.name}? This cannot be undone.`)) return;
    try {
      await api.delete(`/staff/${member._id}`);
      await loadStaff();
    } catch (err) {
      setError(err.response?.data?.message || "Could not delete");
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/admin/login");
  };

  return (
    <div className="page">
      <div className="topbar">
        <div>
          <h1>Staff</h1>
          <div className="sub">Super Admin dashboard</div>
        </div>
        <button className="btn btn-secondary" onClick={handleLogout}>
          Logout
        </button>
      </div>

      {error && <div className="msg msg-error">{error}</div>}

      <div className="row-between">
        <span className="text-muted">
          {staff.length} staff member{staff.length === 1 ? "" : "s"}
        </span>
        <button className="btn" onClick={() => setModal({})}>
          + Add Staff
        </button>
      </div>

      {loading ? (
        <div className="empty">Loading…</div>
      ) : staff.length === 0 ? (
        <div className="card empty">No staff yet. Click “Add Staff” to create one.</div>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th style={{ width: 1 }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {staff.map((member) => (
              <tr key={member._id}>
                <td>{member.name}</td>
                <td>{member.email}</td>
                <td>{member.role || <span className="text-muted">—</span>}</td>
                <td>
                  {member.hasPassword ? (
                    <span className="badge">Registered</span>
                  ) : (
                    <span className="text-muted">Pending</span>
                  )}
                </td>
                <td>
                  <div className="actions">
                    <button
                      className="btn btn-secondary btn-sm"
                      onClick={() => setModal({ staff: member })}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(member)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {modal && (
        <StaffFormModal
          initial={modal.staff}
          onClose={() => setModal(null)}
          onSave={handleSave}
        />
      )}
    </div>
  );
}
