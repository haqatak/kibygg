import ThemeSwitcher from './ThemeSwitcher';
import LanguageSwitcher from './LanguageSwitcher';

export default function Header() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 transition-all duration-300 backdrop-blur-lg border-b border-white/5 bg-[#161023]/70">
      <div className="max-w-[1280px] mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="w-10 h-10 flex items-center justify-center bg-gradient-to-br from-primary to-blue-600 rounded-xl shadow-lg shadow-primary/20">
            <span className="material-symbols-outlined text-white text-2xl">architecture</span>
          </div>
          <h2 className="text-xl font-bold tracking-tight text-white group-hover:text-primary transition-colors">KIBygg</h2>
        </div>
        <nav className="hidden md:flex items-center gap-8">
          <a className="text-sm font-medium text-gray-300 hover:text-white transition-colors relative group" href="#">
            Løsninger
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
          </a>
          <a className="text-sm font-medium text-gray-300 hover:text-white transition-colors relative group" href="#">
            Prosjekter
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
          </a>
          <a className="text-sm font-medium text-gray-300 hover:text-white transition-colors relative group" href="#">
            Om oss
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
          </a>
          <a className="text-sm font-medium text-gray-300 hover:text-white transition-colors relative group" href="#">
            Kontakt
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
          </a>
        </nav>
        <div className="flex items-center gap-4">
          <button className="hidden md:flex items-center gap-2 text-sm font-medium text-gray-300 hover:text-white transition-colors">
            <span className="material-symbols-outlined text-[20px]">search</span>
          </button>
          <LanguageSwitcher />
          <ThemeSwitcher />
          <button className="relative overflow-hidden rounded-xl h-10 px-6 bg-white/5 hover:bg-white/10 border border-white/10 text-white text-sm font-bold transition-all duration-300 group">
            <span className="relative z-10">Logg inn</span>
            <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </button>
        </div>
      </div>
    </header>
  );
}
