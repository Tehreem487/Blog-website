import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={styles.nav}>
      <h2 style={styles.logo}>🚀 BlogApp</h2>

      <div style={styles.links}>
        <Link to="/" style={styles.link}>Home</Link>
        <Link to="/admin" style={styles.link}>Admin</Link>

        <Link to="/login" style={styles.btn}>Login</Link>
        <Link to="/signup" style={styles.btnOutline}>Signup</Link>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    padding: "15px 30px",
    alignItems: "center",
  },
  logo: {
    fontSize: "20px",
    fontWeight: "bold",
  },
  links: {
    display: "flex",
    gap: "15px",
    alignItems: "center",
  },
  link: {
    color: "white",
    textDecoration: "none",
  },
  btn: {
    background: "#4f46e5",
    padding: "8px 14px",
    borderRadius: "8px",
    color: "white",
    textDecoration: "none",
  },
  btnOutline: {
    border: "1px solid white",
    padding: "8px 14px",
    borderRadius: "8px",
    color: "white",
    textDecoration: "none",
  },
};

export default Navbar;