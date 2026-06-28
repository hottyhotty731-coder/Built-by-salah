import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-black/40 backdrop-blur-2xl border-b border-white/5 shrink-0 transition-all duration-300">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center transition-all duration-500 group-hover:scale-105 shadow-[0_0_20px_rgba(255,255,255,0.2)] group-hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] overflow-hidden">
            <img src="/favicon.jpg" alt="Logo" className="w-full h-full object-cover" />
          </div>
          <span className="text-xl font-bold tracking-tight text-white group-hover:text-white/80 transition-colors">
            Salah
          </span>
        </Link>
        <div className="hidden sm:flex gap-8 text-sm font-medium text-white/70 items-center">
          <a href="/#projects" className="hover:text-white transition-colors">
            Work
          </a>
          <a href="/#contact" className="hover:text-white transition-colors">
            Contact
          </a>
          <Link
            to="/admin"
            className="px-5 py-2.5 bg-white/10 hover:bg-white/20 rounded-full transition-all text-white border border-white/10 backdrop-blur-md hover:shadow-[0_0_15px_rgba(255,255,255,0.1)]"
          >
            Admin
          </Link>
        </div>
      </div>
    </nav>
  );
}
