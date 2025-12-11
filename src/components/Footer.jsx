export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/5 bg-background-dark/95 py-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-col gap-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="size-6 bg-primary rounded shadow-neon"></div>
            <span className="text-white font-bold text-lg">KIBygg</span>
          </div>
          <div className="flex flex-wrap justify-center gap-8">
            <a className="text-slate-400 hover:text-primary text-sm font-medium transition-colors" href="#">Privacy Policy</a>
            <a className="text-slate-400 hover:text-primary text-sm font-medium transition-colors" href="#">Terms of Service</a>
            <a className="text-slate-400 hover:text-primary text-sm font-medium transition-colors" href="#">Twitter</a>
            <a className="text-slate-400 hover:text-primary text-sm font-medium transition-colors" href="#">LinkedIn</a>
          </div>
        </div>
        <div className="text-center md:text-left border-t border-white/5 pt-8">
          <p className="text-slate-500 text-sm">© 2024 KIBygg. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
