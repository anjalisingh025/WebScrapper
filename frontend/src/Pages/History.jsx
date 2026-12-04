import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiRequest } from "../api";

export default function History() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchHistory = async () => {
    try {
      const records = await apiRequest(`${import.meta.env.VITE_API_URL}/api/scrape`);
      setData(records);
    } catch (err) {
      console.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const handleDelete = async (id) => {
    try {
      await apiRequest(`${import.meta.env.VITE_API_URL}/api/scrape/${id}`, { method: "DELETE" });
      setData((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      alert(err.message);
    }
  };

  if (loading) {
    return <div style={{ padding: "40px", textAlign: "center" }}>Loading history...</div>;
  }

  return (
    <div style={{ maxWidth: "1050px", margin: "40px auto", padding: "0 20px" }}>
      <h2 style={{ marginBottom: "6px", color: "#1e293b" }}>Scraping History</h2>
      <p style={{ color: "#64748b", marginBottom: "20px" }}>
        View and manage websites stored in MongoDB
      </p>

      {data.length === 0 ? (
        <div style={{ background: "#fff", padding: "30px", borderRadius: "8px", textAlign: "center", color: "#64748b" }}>
          No scraped records yet. Go to <Link to="/" style={{ color: "#2563eb" }}>Home</Link> to scrape your first URL!
        </div>
      ) : (
        <table style={{ width: "100%", borderCollapse: "collapse", background: "#fff", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", borderRadius: "8px", overflow: "hidden" }}>
          <thead>
            <tr style={{ background: "#f8fafc", textAlign: "left", borderBottom: "2px solid #e2e8f0" }}>
              <th style={cellStyle}>#</th>
              <th style={cellStyle}>Website URL</th>
              <th style={cellStyle}>Page Title</th>
              <th style={cellStyle}>Scraped On</th>
              <th style={cellStyle}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item, idx) => (
              <tr key={item._id} style={{ borderBottom: "1px solid #f1f5f9" }}>
                <td style={cellStyle}>{idx + 1}</td>
                <td style={cellStyle}>
                  <a href={item.url} target="_blank" rel="noreferrer" style={{ color: "#2563eb" }}>
                    {item.url}
                  </a>
                </td>
                <td style={cellStyle}>{item.pageTitle}</td>
                <td style={cellStyle}>{item.scrapedDate}</td>
                <td style={{ ...cellStyle, display: "flex", gap: "8px" }}>
                  <Link to={`/details/${item._id}`} style={viewBtn}>
                    View
                  </Link>
                  <button onClick={() => handleDelete(item._id)} style={deleteBtn}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

const cellStyle = { padding: "12px 16px", fontSize: "0.9rem" };
const viewBtn = { background: "#2563eb", color: "#fff", padding: "6px 14px", textDecoration: "none", borderRadius: "4px", fontSize: "0.85rem" };
const deleteBtn = { background: "#ef4444", color: "#fff", padding: "6px 12px", border: "none", borderRadius: "4px", fontSize: "0.85rem", cursor: "pointer" };