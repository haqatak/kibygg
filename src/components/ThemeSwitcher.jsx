import { useContext } from 'react';
import { ThemeContext } from '../contexts/ThemeContext';

export default function ThemeSwitcher() {
  const { theme, setTheme } = useContext(ThemeContext);

  return (
    <div className="hidden md:flex items-center p-1 gap-1 bg-white/5 border border-white/10 rounded-full backdrop-blur-md">
      <button
        aria-label="Light Mode"
        className={`w-8 h-8 rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/5 transition-all duration-300 ${
          theme === 'light' ? 'bg-primary/20 border border-primary/30 text-white shadow-[0_0_12px_-2px_rgba(89,13,242,0.6)]' : ''
        }`}
        onClick={() => setTheme('light')}
      >
        <span className="material-symbols-outlined text-[18px]">light_mode</span>
      </button>
      <button
        aria-label="Dark Mode"
        className={`w-8 h-8 rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/5 transition-all duration-300 ${
          theme === 'dark' ? 'bg-primary/20 border border-primary/30 text-white shadow-[0_0_12px_-2px_rgba(89,13,242,0.6)]' : ''
        }`}
        onClick={() => setTheme('dark')}
      >
        <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>dark_mode</span>
      </button>
    </div>
  );
}
