import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="px-6 py-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-sm bg-black/60 backdrop-blur-md relative z-10 group/footer">
      <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 text-white/60 items-center text-center sm:text-left">
        <span>
          &copy; {new Date().getFullYear()} Salah. All rights reserved.
        </span>
        <span className="flex items-center gap-2 font-medium text-white/80">
          <span className="w-2 h-2 rounded-full bg-white animate-pulse shadow-[0_0_8px_rgba(255,255,255,0.8)]"></span>
          Available for new work
        </span>
      </div>
      <div className="flex gap-4 sm:gap-6 items-center flex-wrap justify-center text-white/60 font-medium">
        <a
          href="mailto:contact@example.com"
          className="hover:text-white transition-colors"
        >
          Email
        </a>
        <a href="#" className="hover:text-white transition-colors">
          Twitter
        </a>
        <a href="#" className="hover:text-white transition-colors">
          GitHub
        </a>
        <Link to="/admin" className="w-1.5 h-1.5 rounded-full bg-white/5 hover:bg-white/50 transition-colors ml-4" aria-label="Admin"></Link>
      </div>
    </footer>
  );
}
