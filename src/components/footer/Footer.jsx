import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white py-10 dark:border-white/10 dark:bg-slate-950">
      <div className="section grid gap-8 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <h2 className="text-2xl font-black text-secondary dark:text-white">DriveEase</h2>
          <p className="mt-3 max-w-md text-sm leading-6 text-slate-600 dark:text-slate-300">Premium self-drive rentals with transparent pricing, instant booking, and helpful support.</p>
        </div>
        <div>
          <h3 className="font-bold text-slate-900 dark:text-white">Explore</h3>
          <div className="mt-3 grid gap-2 text-sm text-slate-600 dark:text-slate-300">
            <Link to="/cars">Available Cars</Link>
            <Link to="/checkout">Checkout</Link>
            <Link to="/login">Login</Link>
          </div>
        </div>
        <div>
          <h3 className="font-bold text-slate-900 dark:text-white">Contact</h3>
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">support@driveease.example<br />+91 98765 43210</p>
        </div>
      </div>
    </footer>
  );
}
