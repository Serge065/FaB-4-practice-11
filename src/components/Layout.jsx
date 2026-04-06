import { Link, useNavigate } from "react-router-dom";

export default function Layout({ children }) {
  const navigate = useNavigate();
  const logout = () => {

    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");

    navigate("/login");

  };
  return (
    <div style={styles.container}>
      <nav style={styles.nav}>
        <div style={styles.logo}>
          Game Store
        </div>
        <div style={styles.links}>
          <Link to="/products">Products</Link>
          <Link to="/create">Add Game</Link>
          <Link to="/profile">Profile</Link>
          <button onClick={logout}>
            Logout
          </button>
        </div>
      </nav>
      <div style={styles.content}>
        {children}
      </div>
    </div>
  );
}

const styles = {

  container: {
    fontFamily: "Arial"
  },

  nav: {
    display: "flex",
    justifyContent: "space-between",
    padding: "15px",
    background: "#222",
    color: "white"
  },

  logo: {
    fontWeight: "bold"
  },

  links: {
    display: "flex",
    gap: "15px"
  },

  content: {
    padding: "30px"
  }

};