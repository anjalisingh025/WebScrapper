import { Link, useLocation } from "react-router-dom";
import { Globe } from "lucide-react";
export default function Navbar() {
  const location = useLocation();
  return (
    <nav style={styles.nav}>
      <div style={styles.brand}>
        <Globe size={24} color="#60a5fa" />
        <span style={styles.title}>Web Scraper</span>
      </div>
      <div style={styles.links}>
        <Link 
          to="/" 
          style={location.pathname === "/" ? styles.activeLink : styles.link}
        >
          Home
        </Link>
        <Link 
          to="/history" 
          style={location.pathname.startsWith("/history") ? styles.activeLink : styles.link}
        >
          History
        </Link>
      </div>
    </nav>
  );
}
const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#1e293b",
    padding: "14px 28px",
    color: "#fff"
  },
  brand: { display: "flex", alignItems: "center", gap: "10px" },
  title: { fontSize: "1.2rem", fontWeight: "bold" },
  links: { display: "flex", gap: "18px" },
  link: { color: "#cbd5e1", textDecoration: "none", fontSize: "0.95rem" },
  activeLink: { color: "#60a5fa", textDecoration: "none", fontWeight: "bold", borderBottom: "2px solid #60a5fa" }
};