export default function Solutions() {
  return (
    <main className="relative z-10 flex-grow flex flex-col justify-center py-20 px-6">
      <div className="max-w-7xl mx-auto w-full flex flex-col gap-16">
        <div className="flex flex-col gap-6 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center justify-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 w-fit mx-auto backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-accent-neon animate-pulse"></span>
            <span className="text-xs font-semibold text-accent-neon uppercase tracking-wider">Future of Construction</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-white leading-tight tracking-tight">
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent-neon">Solutions</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-400 font-light leading-relaxed">
            High-performance AI tools built for the modern construction site.
            <br className="hidden md:block" />Seamlessly digitize workflows and automate logistics.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full">
          <article className="group glass-card rounded-2xl p-8 md:p-10 flex flex-col gap-8 transition-all duration-500 relative overflow-hidden">
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/20 rounded-full blur-[60px] group-hover:bg-primary/30 transition-all duration-500"></div>
            <div className="relative z-10 flex flex-col gap-6 h-full">
              <div className="flex items-start justify-between">
                <div className="size-16 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-primary/50 transition-colors">
                  <span className="material-symbols-outlined text-white text-[32px] icon-glow group-hover:scale-110 transition-transform duration-300">smart_toy</span>
                </div>
                <span className="px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-bold uppercase border border-primary/20">Assistanse</span>
              </div>
              <div className="flex flex-col gap-3">
                <h3 className="text-2xl md:text-3xl font-bold text-white group-hover:text-primary-light transition-colors">AI-Agenter</h3>
                <p className="text-slate-400 leading-relaxed group-hover:text-slate-300 transition-colors">
                  Intelligent virtual assistants that handle logistics, scheduling, and procurement 24/7. They learn from your site data to predict delays before they happen.
                </p>
              </div>
              <div className="mt-auto pt-4">
                <button className="flex items-center gap-2 text-white font-semibold text-sm group-hover:gap-4 transition-all">
                  Explore Agents
                  <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
                </button>
              </div>
            </div>
          </article>
          <article className="group glass-card rounded-2xl p-8 md:p-10 flex flex-col gap-8 transition-all duration-500 relative overflow-hidden">
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-accent-neon/10 rounded-full blur-[60px] group-hover:bg-accent-neon/20 transition-all duration-500"></div>
            <div className="relative z-10 flex flex-col gap-6 h-full">
              <div className="flex items-start justify-between">
                <div className="size-16 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-accent-neon/50 transition-colors">
                  <span className="material-symbols-outlined text-white text-[32px] icon-glow group-hover:scale-110 transition-transform duration-300" style={{ textShadow: '0 0 10px rgba(0,240,255,0.5)' }}>dataset</span>
                </div>
                <span className="px-3 py-1 rounded-full bg-accent-neon/10 text-accent-neon text-xs font-bold uppercase border border-accent-neon/20">Plattform</span>
              </div>
              <div className="flex flex-col gap-3">
                <h3 className="text-2xl md:text-3xl font-bold text-white group-hover:text-accent-neon transition-colors">Komplett Digitalisering</h3>
                <p className="text-slate-400 leading-relaxed group-hover:text-slate-300 transition-colors">
                  A unified platform to digitize your entire workflow from blueprint to final brick. Connect stakeholders, visualize BIM models, and track progress in real-time.
                </p>
              </div>
              <div className="mt-auto pt-4">
                <button className="flex items-center gap-2 text-white font-semibold text-sm group-hover:gap-4 transition-all">
                  View Platform
                  <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
                </button>
              </div>
            </div>
          </article>
        </div>
      </div>
    </main>
  );
}
