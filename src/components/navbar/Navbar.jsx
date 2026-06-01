import { Link, NavLink, useNavigate } from "react-router-dom";
import { Car, Heart, LogOut, Moon, Sun } from "lucide-react";
import { useAuthStore } from "../../store/authStore";
import { useThemeStore } from "../../store/themeStore";

export default function Navbar() {
  const { user, logout } = useAuthStore();
  const { darkMode, toggleDarkMode } = useThemeStore();
  const navigate = useNavigate();
  const linkClass = ({ isActive }) =>
    `rounded-lg px-3 py-2 text-sm font-semibold transition ${isActive ? "bg-blue-50 text-primary dark:bg-blue-950/70" : "text-slate-600 hover:text-primary dark:text-slate-300"}`;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/85 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/85">
      <nav className="section flex h-16 items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2 font-black text-secondary dark:text-white">
          <span className="grid h-10 w-10 place-items-center rounded-lg bg-primary text-white"><Car size={22} /></span>
          <span className="text-xl">DriveEase</span>
        </Link>
        <div className="hidden items-center gap-1 md:flex">
          <NavLink className={linkClass} to="/">Home</NavLink>
          <NavLink className={linkClass} to="/cars">Cars</NavLink>
          <NavLink className={linkClass} to="/checkout">Checkout</NavLink>
        </div>
        <div className="flex items-center gap-2">
          <button className="btn-ghost h-10 w-10 p-0" onClick={toggleDarkMode} aria-label="Toggle dark mode">
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <Link className="btn-ghost hidden h-10 w-10 p-0 sm:inline-flex" to="/cars" aria-label="Wishlist">
            <Heart size={18} />
          </Link>
          {user ? (
            <button className="btn-ghost h-10 px-3" onClick={() => { logout(); navigate("/login"); }}>
              <LogOut size={16} /> <span className="hidden sm:inline">Logout</span>
            </button>
          ) : (
            <Link className="btn-primary h-10 px-4" to="/login">Login</Link>
          )}
        </div>
      </nav>
    </header>
  );
}
