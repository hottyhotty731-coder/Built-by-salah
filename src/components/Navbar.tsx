import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-black/60 backdrop-blur-xl border-b border-white/5 shrink-0 transition-all duration-500">
      <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-4 group">
          <div className="w-10 h-10 bg-green-500/10 rounded-full flex items-center justify-center transition-all duration-700 group-hover:scale-110 shadow-[0_0_20px_rgba(74,222,128,0.15)] group-hover:shadow-[0_0_40px_rgba(74,222,128,0.3)] overflow-hidden border border-green-500/20">
            <img src="/favicon.jpg" alt="Logo" className="w-full h-full object-cover mix-blend-luminosity opacity-90 group-hover:mix-blend-normal group-hover:opacity-100 transition-all duration-500" />
          </div>
          <span className="text-xl font-display font-bold tracking-tight text-white group-hover:text-green-400 transition-colors">
            Salah
          </span>
        </Link>
        <div className="hidden sm:flex gap-10 text-sm font-semibold text-white/60 items-center uppercase tracking-widest">
          <a href="/#projects" className="hover:text-green-400 transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1px] after:bg-green-400 after:origin-bottom-right after:scale-x-0 hover:after:origin-bottom-left hover:after:scale-x-100 after:transition-transform after:duration-300">
            Work
          </a>
          <a href="/#contact" className="hover:text-green-400 transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1px] after:bg-green-400 after:origin-bottom-right after:scale-x-0 hover:after:origin-bottom-left hover:after:scale-x-100 after:transition-transform after:duration-300">
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
}
