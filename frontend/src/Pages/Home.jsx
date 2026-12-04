import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Globe, Search, RotateCcw } from "lucide-react";
import { apiRequest } from "../api";

export default function Home() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleScrape = async (e) => {
    e.preventDefault();
    if (!url.trim()) return;
    setLoading(true);
    setError("");

    try {
      const created = await apiRequest(`${import.meta.env.VITE_API_URL}/api/scrape`, {
        method: "POST",
        body: JSON.stringify({ url }),
      });
      navigate(`/details/${created._id}`);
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
          <Globe size={42} color="#2563eb" />
        </div>
        <h1 style={styles.heading}>Web Scraper</h1>
        <p style={styles.subtext}>
          Extract valuable data from any website. Enter a website URL, scrape useful information, and save it to MongoDB.
        </p>

        {error && <div style={styles.error}>{error}</div>}

        <form onSubmit={handleScrape} style={styles.form}>
          <label style={styles.label}>Website URL</label>
          <input
            type="url"
            placeholder="https://www.example.com"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            required
            style={styles.input}
          />
          <div style={styles.btnRow}>
            <button type="submit" disabled={loading} style={styles.submitBtn}>
              <Search size={16} /> {loading ? "Scraping..." : "Scrape Website"}
            </button>
            <button type="button" onClick={() => setUrl("")} style={styles.resetBtn}>
              <RotateCcw size={16} /> Reset
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

const styles = {
  container: { display: "flex", justifyContent: "center", alignItems: "center", minHeight: "80vh", padding: "20px" },
  card: { maxWidth: "560px", width: "100%", background: "#fff", padding: "36px", borderRadius: "10px", boxShadow: "0 4px 14px rgba(0,0,0,0.08)", textAlign: "center" },
  iconCircle: { margin: "0 auto 16px", width: "70px", height: "70px", borderRadius: "50%", background: "#eff6ff", display: "flex", alignItems: "center", justifyContent: "center" },
  heading: { fontSize: "1.8rem", color: "#1e293b", margin: "0 0 10px" },
  subtext: { color: "#64748b", fontSize: "0.95rem", lineHeight: "1.5", marginBottom: "24px" },
  error: { background: "#fee2e2", color: "#b91c1c", padding: "10px", borderRadius: "6px", fontSize: "0.85rem", marginBottom: "16px" },
  form: { textAlign: "left" },
  label: { display: "block", fontSize: "0.85rem", fontWeight: "600", color: "#475569", marginBottom: "6px" },
  input: { width: "100%", padding: "10px 12px", border: "1px solid #cbd5e1", borderRadius: "6px", boxSizing: "border-box", fontSize: "0.95rem", marginBottom: "16px" },
  btnRow: { display: "flex", gap: "10px" },
  submitBtn: { flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", background: "#2563eb", color: "#fff", border: "none", padding: "10px", borderRadius: "6px", cursor: "pointer", fontWeight: "600" },
  resetBtn: { display: "flex", alignItems: "center", justifyContent: "center", gap: "6px", background: "#f1f5f9", color: "#475569", border: "1px solid #cbd5e1", padding: "10px 16px", borderRadius: "6px", cursor: "pointer" },
};