import { useContext } from 'react';
import { LanguageContext } from '../contexts/LanguageContext';

export default function LanguageSwitcher() {
  const { language, setLanguage } = useContext(LanguageContext);

  return (
    <div className="hidden md:flex items-center p-1 gap-1 bg-white/5 border border-white/10 rounded-full backdrop-blur-md">
      <button
        aria-label="Switch to Norwegian"
        className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${
          language === 'NO' ? 'bg-primary/20 border border-primary/30 text-white shadow-[0_0_12px_-2px_rgba(89,13,242,0.6)]' : 'text-gray-400 hover:text-white hover:bg-white/5'
        }`}
        onClick={() => setLanguage('NO')}
      >
        NO
      </button>
      <button
        aria-label="Switch to English"
        className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${
          language === 'EN' ? 'bg-primary/20 border border-primary/30 text-white shadow-[0_0_12px_-2px_rgba(89,13,242,0.6)]' : 'text-gray-400 hover:text-white hover:bg-white/5'
        }`}
        onClick={() => setLanguage('EN')}
      >
        EN
      </button>
    </div>
  );
}
