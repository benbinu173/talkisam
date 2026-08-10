import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axios";
import { setAuth } from "../auth";

export default function StaffLogin() {
  const navigate = useNavigate();
  const [step, setStep] = useState("email"); // "email" | "set" | "login"
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

//  looking up the email the admin registered.
  const checkEmail = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { data } = await api.post("/auth/staff/check", { email });
      setStep(data.hasPassword ? "login" : "set");
    } catch (err) {
      setError(err.response?.data?.message || "Could not verify email");
    } finally {
      setLoading(false);
    }
  };
// setting up passwird for a first time registration
  const setNewPassword = async (e) => {
    e.preventDefault();
    setError("");
    if (password !== confirm) {
      setError("Passwords do not match");
      return;
    }
    setLoading(true);
    try {
      const { data } = await api.post("/auth/staff/set-password", { email, password });
      setAuth(data.token, data.type);
      navigate("/staff/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Could not set password");
    } finally {
      setLoading(false);
    }
  };

  // helping the staff to log in
  const login = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { data } = await api.post("/auth/staff/login", { email, password });
      setAuth(data.token, data.type);
      navigate("/staff/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrap">
      <div className="card auth-card">
        <h2>Staff Login</h2>

        {step === "email" && (
          <>
            <p className="subtitle">Enter the email your admin registered</p>
            {error && <div className="msg msg-error">{error}</div>}
            <form onSubmit={checkEmail}>
              <div className="field">
                <label>Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoFocus
                />
              </div>
              <button className="btn" style={{ width: "100%" }} disabled={loading}>
                {loading ? "Checking…" : "Continue"}
              </button>
            </form>
          </>
        )}

        {step === "set" && (
          <>
            <p className="subtitle">
              First time here — create a password for <b>{email}</b>
            </p>
            {error && <div className="msg msg-error">{error}</div>}
            <form onSubmit={setNewPassword}>
              <div className="field">
                <label>New password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoFocus
                />
              </div>
              <div className="field">
                <label>Confirm password</label>
                <input
                  type="password"
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  required
                />
              </div>
              <button className="btn" style={{ width: "100%" }} disabled={loading}>
                {loading ? "Saving…" : "Create password & continue"}
              </button>
            </form>
          </>
        )}

        {step === "login" && (
          <>
            <p className="subtitle">
              Welcome back — enter your password for <b>{email}</b>
            </p>
            {error && <div className="msg msg-error">{error}</div>}
            <form onSubmit={login}>
              <div className="field">
                <label>Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoFocus
                />
              </div>
              <button className="btn" style={{ width: "100%" }} disabled={loading}>
                {loading ? "Signing in…" : "Sign in"}
              </button>
            </form>
          </>
        )}

        <p className="mt">
          {step === "email" ? (
            <Link to="/">← Back</Link>
          ) : (
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setStep("email");
                setPassword("");
                setConfirm("");
                setError("");
              }}
            >
              ← Use a different email
            </a>
          )}
        </p>
      </div>
    </div>
  );
}
