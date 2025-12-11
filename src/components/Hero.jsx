export default function Hero() {
  return (
    <main className="relative z-10 pt-32 pb-20 lg:pt-48 lg:pb-32 min-h-screen flex flex-col items-center justify-center">
      <div className="layout-content-container max-w-[1280px] w-full px-6 flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
        <div className="flex-1 flex flex-col gap-8 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 w-fit mx-auto lg:mx-0 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
            <span className="text-xs font-semibold text-gray-300 uppercase tracking-wider">AI Versjon 2.0 lansert</span>
          </div>
          <h1 className="text-5xl lg:text-7xl font-black leading-[1.1] tracking-tight">
            KIBygg: <br />
            <span className="text-gradient-primary">AI-Driven Byggestyring.</span>
          </h1>
          <h2 className="text-lg lg:text-xl text-gray-400 font-light leading-relaxed max-w-2xl mx-auto lg:mx-0">
            Fremtiden for ditt prosjekt starter her. Fra smarte assistenter til komplett digitalisering – vi transformerer byggeprosjekter for økt effektivitet og reduserte kostnader.
          </h2>
          <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start mt-2">
            <button className="w-full sm:w-auto h-14 px-8 rounded-xl bg-primary hover:bg-primary/90 text-white text-base font-bold shadow-[0_0_20px_-5px_rgba(89,13,242,0.5)] hover:shadow-[0_0_30px_-5px_rgba(89,13,242,0.7)] transition-all duration-300 flex items-center justify-center gap-2 group">
              Start Din AI-Reise
              <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </button>
            <button className="w-full sm:w-auto h-14 px-8 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white text-base font-semibold backdrop-blur-sm transition-all duration-300 flex items-center justify-center gap-2">
              <span className="material-symbols-outlined">play_circle</span>
              Se Demo
            </button>
          </div>
          <div className="flex items-center gap-8 justify-center lg:justify-start mt-8 pt-8 border-t border-white/5">
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-white">200+</span>
              <span className="text-xs text-gray-500 uppercase tracking-wider">Prosjekter</span>
            </div>
            <div className="w-px h-10 bg-white/10"></div>
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-white">45%</span>
              <span className="text-xs text-gray-500 uppercase tracking-wider">Effektivitet</span>
            </div>
            <div className="w-px h-10 bg-white/10"></div>
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-white">24/7</span>
              <span className="text-xs text-gray-500 uppercase tracking-wider">AI Support</span>
            </div>
          </div>
        </div>
        <div className="flex-1 w-full relative group perspective-1000">
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 to-blue-500/30 blur-[60px] rounded-full transform scale-90 group-hover:scale-100 transition-transform duration-700"></div>
          <div className="relative w-full aspect-[4/3] rounded-2xl border border-white/10 bg-glass-gradient backdrop-blur-2xl shadow-2xl overflow-hidden flex flex-col transition-all duration-500 hover:border-white/20 hover:translate-y-[-5px]">
            <div className="h-10 border-b border-white/5 flex items-center px-4 gap-2 bg-white/5">
              <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
              <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
              <div className="ml-auto w-32 h-2 rounded-full bg-white/10"></div>
            </div>
            <div className="flex-1 p-6 relative">
              <div className="grid grid-cols-3 gap-4 h-full">
                <div className="col-span-1 bg-white/5 rounded-xl border border-white/5 p-4 flex flex-col gap-3">
                  <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center mb-2">
                    <span className="material-symbols-outlined text-primary">smart_toy</span>
                  </div>
                  <div className="h-2 w-full bg-white/10 rounded-full"></div>
                  <div className="h-2 w-2/3 bg-white/10 rounded-full"></div>
                  <div className="h-2 w-3/4 bg-white/10 rounded-full"></div>
                  <div className="mt-auto p-3 rounded-lg bg-green-500/10 border border-green-500/20">
                    <div className="text-[10px] text-green-400 font-bold">OPTIMALISERT</div>
                  </div>
                </div>
                <div className="col-span-2 flex flex-col gap-4">
                  <div className="flex-1 bg-gradient-to-b from-white/5 to-transparent rounded-xl border border-white/5 relative overflow-hidden">
                    <svg className="absolute bottom-0 left-0 w-full h-full text-primary" preserveAspectRatio="none" viewBox="0 0 100 50">
                      <path d="M0,50 L0,40 Q10,20 20,35 T40,25 T60,10 T80,30 T100,5 V50 Z" fill="url(#grad1)" opacity="0.4"></path>
                      <path d="M0,40 Q10,20 20,35 T40,25 T60,10 T80,30 T100,5" fill="none" stroke="currentColor" strokeWidth="0.5"></path>
                      <defs>
                        <linearGradient id="grad1" x1="0%" x2="0%" y1="0%" y2="100%">
                          <stop offset="0%" style={{ stopColor: 'rgb(89,13,242)', stopOpacity: 1 }}></stop>
                          <stop offset="100%" style={{ stopColor: 'rgb(89,13,242)', stopOpacity: 0 }}></stop>
                        </linearGradient>
                      </defs>
                    </svg>
                  </div>
                  <div className="h-24 grid grid-cols-2 gap-4">
                    <div className="bg-white/5 rounded-xl border border-white/5 p-3">
                      <div className="text-xs text-gray-400">Budsjett</div>
                      <div className="text-xl font-bold text-white mt-1">-12.5%</div>
                      <div className="text-[10px] text-green-400">↑ Besparelse</div>
                    </div>
                    <div className="bg-white/5 rounded-xl border border-white/5 p-3">
                      <div className="text-xs text-gray-400">Fremdrift</div>
                      <div className="text-xl font-bold text-white mt-1">+8.2%</div>
                      <div className="text-[10px] text-green-400">↑ Raskere</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute top-10 -right-6 bg-[#1f1b2e] border border-white/10 rounded-lg p-3 shadow-xl backdrop-blur-md z-20 flex items-center gap-3 w-48">
                <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center">
                  <span className="material-symbols-outlined text-green-400 text-sm">check</span>
                </div>
                <div>
                  <div className="text-xs font-bold text-white">Analyse ferdig</div>
                  <div className="text-[10px] text-gray-400">0.02s behandlingstid</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
