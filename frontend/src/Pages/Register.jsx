import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserPlus } from "lucide-react";
import { apiRequest } from "../api";

export default function Register({ onLoginSuccess }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const data = await apiRequest(`${import.meta.env.VITE_API_URL}/api/auth/register`, {
        method: "POST",
        body: JSON.stringify({ name, email, password }),
      });
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      onLoginSuccess(data.user);
      navigate("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.iconCircle}>
          <UserPlus size={32} color="#2563eb" />
        </div>
        <h2 style={styles.heading}>Create Account</h2>
        <p style={styles.subtext}>Register to save and manage your scraped sites</p>

        {error && <div style={styles.error}>{error}</div>}

        <form onSubmit={handleSubmit} style={styles.form}>
          <label style={styles.label}>Full Name</label>
          <input
            type="text"
            placeholder="Kartavya Gadekar"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            style={styles.input}
          />

          <label style={styles.label}>Email Address</label>
          <input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={styles.input}
          />

          <label style={styles.label}>Password (min 6 characters)</label>
          <input
            type="password"
            placeholder="••••••••"
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={styles.input}
          />

          <button type="submit" disabled={loading} style={styles.submitBtn}>
            {loading ? "Creating account..." : "Register"}
          </button>
        </form>

        <p style={styles.footerText}>
          Already have an account?{" "}
          <Link to="/login" style={styles.link}>
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: { display: "flex", justifyContent: "center", alignItems: "center", minHeight: "82vh", padding: "20px" },
  card: { maxWidth: "420px", width: "100%", background: "#fff", padding: "32px", borderRadius: "10px", boxShadow: "0 4px 14px rgba(0,0,0,0.08)", textAlign: "center" },
  iconCircle: { margin: "0 auto 14px", width: "60px", height: "60px", borderRadius: "50%", background: "#eff6ff", display: "flex", alignItems: "center", justifyContent: "center" },
  heading: { fontSize: "1.5rem", color: "#1e293b", marginBottom: "6px" },
  subtext: { color: "#64748b", fontSize: "0.9rem", marginBottom: "20px" },
  error: { background: "#fee2e2", color: "#b91c1c", padding: "10px", borderRadius: "6px", fontSize: "0.85rem", marginBottom: "16px" },
  form: { textAlign: "left" },
  label: { display: "block", fontSize: "0.85rem", fontWeight: "600", color: "#475569", marginBottom: "6px" },
  input: { width: "100%", padding: "10px 12px", border: "1px solid #cbd5e1", borderRadius: "6px", fontSize: "0.95rem", marginBottom: "16px" },
  submitBtn: { width: "100%", background: "#2563eb", color: "#fff", border: "none", padding: "11px", borderRadius: "6px", cursor: "pointer", fontWeight: "600", fontSize: "0.95rem" },
  footerText: { marginTop: "18px", fontSize: "0.9rem", color: "#64748b" },
  link: { color: "#2563eb", fontWeight: "600", textDecoration: "none" },
};