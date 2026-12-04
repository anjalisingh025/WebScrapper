import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { apiRequest } from "../api";

export default function Details() {
  const { id } = useParams();
  const [record, setRecord] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiRequest(`${import.meta.env.VITE_API_URL}/api/scrape/${id}`)
      .then((data) => setRecord(data))
      .catch(() => setRecord(null))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return <div style={{ padding: "40px", textAlign: "center" }}>Loading details...</div>;
  }

  if (!record) {
    return (
      <div style={{ padding: "40px", textAlign: "center" }}>
        Record not found. <Link to="/history">Back to History</Link>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: "900px", margin: "30px auto", padding: "0 20px" }}>
      <Link to="/history" style={{ color: "#2563eb", textDecoration: "none", display: "inline-block", marginBottom: "16px" }}>
        ← Back to History
      </Link>

      <div style={card}>
        <h2 style={{ marginTop: 0, marginBottom: "12px" }}>Scraped Website Details</h2>
        <p style={{ marginBottom: "6px" }}>
          <strong>Website URL:</strong> <a href={record.url} target="_blank" rel="noreferrer">{record.url}</a>
        </p>
        <p style={{ marginBottom: "6px" }}><strong>Page Title:</strong> {record.pageTitle}</p>
        <p><strong>Scraped Date & Time:</strong> {record.scrapedDate}</p>
      </div>

      <div style={card}>
        <h3 style={{ marginBottom: "10px" }}>Headings</h3>
        <ul style={{ paddingLeft: "20px" }}>
          {record.headings.map((h, i) => <li key={i} style={{ marginBottom: "4px" }}>{h}</li>)}
        </ul>
      </div>

      <div style={card}>
        <h3 style={{ marginBottom: "10px" }}>Links</h3>
        <ul style={{ paddingLeft: "20px" }}>
          {record.links.map((link, i) => (
            <li key={i} style={{ marginBottom: "4px", wordBreak: "break-all" }}>
              <a href={link} target="_blank" rel="noreferrer">{link}</a>
            </li>
          ))}
        </ul>
      </div>

      {record.products && record.products.length > 0 && (
        <div style={card}>
          <h3 style={{ marginBottom: "10px" }}>Products Sample</h3>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "#f8fafc", textAlign: "left" }}>
                <th style={{ padding: "8px" }}>Product Name</th>
                <th style={{ padding: "8px" }}>Price</th>
              </tr>
            </thead>
            <tbody>
              {record.products.map((p, i) => (
                <tr key={i} style={{ borderBottom: "1px solid #f1f5f9" }}>
                  <td style={{ padding: "8px" }}>{p.name}</td>
                  <td style={{ padding: "8px" }}>{p.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

const card = { background: "#fff", padding: "20px", borderRadius: "8px", boxShadow: "0 2px 6px rgba(0,0,0,0.05)", marginBottom: "20px" };