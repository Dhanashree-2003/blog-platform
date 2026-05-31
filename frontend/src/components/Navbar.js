import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");

    window.location.href = "/login";
  };

  // Before login
  if (!token) {
    return (
      <nav style={{ padding: "20px", borderBottom: "1px solid gray" }}>
        <Link to="/login">Login</Link>

        {"  "}

        <Link to="/register">Register</Link>
      </nav>
    );
  }

  // After login
  return (
    <nav style={{ padding: "20px", borderBottom: "1px solid gray" }}>
      <Link to="/">Home</Link>

      {"  "}

      <Link to="/create">Create Post</Link>

      {"  "}

      <button onClick={handleLogout}>Logout</button>
    </nav>
  );
}

export default Navbar;
