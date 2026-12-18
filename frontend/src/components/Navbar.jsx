import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const navLinkClass = ({ isActive }) =>
  `text-sm font-medium transition-colors ${isActive ? "text-navy-800" : "text-muted hover:text-navy-700"}`;

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <header className="sticky top-0 z-40 border-b border-navy-100 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link to="/" className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-navy-700 font-display text-lg font-semibold text-gold-300">
            G
          </span>
          <span className="font-display text-lg font-semibold text-navy-800">Greenfield College</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          <NavLink to="/" end className={navLinkClass}>Home</NavLink>
          <NavLink to="/notices" className={navLinkClass}>Notices</NavLink>
          <NavLink to="/courses" className={navLinkClass}>Courses</NavLink>
          {user && <NavLink to="/results" className={navLinkClass}>Results</NavLink>}
          {user?.role === "admin" && <NavLink to="/admin" className={navLinkClass}>Admin Panel</NavLink>}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {user ? (
            <>
              <span className="text-sm text-muted">
                {user.name} <span className="text-xs uppercase text-gold-600">({user.role})</span>
              </span>
              <button type="button" onClick={handleLogout} className="btn-secondary !py-2">
                Log out
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn-secondary !py-2">Log in</Link>
              <Link to="/register" className="btn-primary !py-2">Sign up</Link>
            </>
          )}
        </div>

        <button
          type="button"
          className="text-navy-700 md:hidden"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-navy-100 bg-white px-4 py-3 md:hidden">
          <div className="flex flex-col gap-3">
            <NavLink to="/" end className={navLinkClass} onClick={() => setMenuOpen(false)}>Home</NavLink>
            <NavLink to="/notices" className={navLinkClass} onClick={() => setMenuOpen(false)}>Notices</NavLink>
            <NavLink to="/courses" className={navLinkClass} onClick={() => setMenuOpen(false)}>Courses</NavLink>
            {user && <NavLink to="/results" className={navLinkClass} onClick={() => setMenuOpen(false)}>Results</NavLink>}
            {user?.role === "admin" && (
              <NavLink to="/admin" className={navLinkClass} onClick={() => setMenuOpen(false)}>Admin Panel</NavLink>
            )}
            <hr className="border-navy-100" />
            {user ? (
              <button type="button" onClick={handleLogout} className="btn-secondary w-full">Log out</button>
            ) : (
              <>
                <Link to="/login" className="btn-secondary w-full" onClick={() => setMenuOpen(false)}>Log in</Link>
                <Link to="/register" className="btn-primary w-full" onClick={() => setMenuOpen(false)}>Sign up</Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
