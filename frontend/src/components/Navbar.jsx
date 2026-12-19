import { BookOpen, LogOut, Menu, X } from "lucide-react";
import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, signOut } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  function logout() {
    signOut();
    setMenuOpen(false);
    navigate("/");
  }

  return (
    <header className="site-header">
      <div className="nav-shell">
        <Link className="brand" to="/" onClick={() => setMenuOpen(false)}>
          <span className="brand-mark"><BookOpen size={19} strokeWidth={2.5} /></span>
          <span>learn<span className="brand-accent">hub</span></span>
        </Link>
        <button className="mobile-menu" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={`nav-links ${menuOpen ? "is-open" : ""}`}>
          <NavLink to="/courses" onClick={() => setMenuOpen(false)}>Explore courses</NavLink>
          {user ? (
            <>
              <NavLink to="/dashboard" onClick={() => setMenuOpen(false)}>Dashboard</NavLink>
              <span className="nav-user"><span className="avatar">{user.name.charAt(0).toUpperCase()}</span>{user.name.split(" ")[0]}</span>
              <button className="nav-logout" onClick={logout}><LogOut size={15} /> Sign out</button>
            </>
          ) : (
            <>
              <NavLink to="/login" onClick={() => setMenuOpen(false)}>Log in</NavLink>
              <Link className="button button-dark nav-cta" to="/register" onClick={() => setMenuOpen(false)}>Get started <span>↗</span></Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
