export default function Benefits() {
  return (
    <div className="relative flex flex-grow flex-col items-center justify-center w-full py-20 px-4 md:px-10 lg:px-20 overflow-hidden">
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] pointer-events-none mix-blend-screen"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none mix-blend-screen"></div>
      <div className="relative z-10 w-full max-w-[1200px] mb-16 text-center">
        <span className="inline-block py-1 px-3 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold tracking-wider uppercase mb-4 shadow-[0_0_10px_rgba(89,13,242,0.2)]">
          KI-Drevet Innovasjon
        </span>
        <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-6">
          AI-Drevet Byggeledelse
        </h2>
        <p className="text-slate-400 text-lg max-w-2xl mx-auto font-light leading-relaxed">
          Opplev fremtiden innen byggeledelse. Vår teknologi gir deg verktøyene du trenger for å bygge smartere, raskere og grønnere.
        </p>
      </div>
      <div className="relative z-10 w-full max-w-[1200px]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          <div className="glass-card group rounded-2xl p-8 flex flex-col gap-6 transition-all duration-300 hover:-translate-y-2 hover:border-primary/50 hover:shadow-[0_0_30px_rgba(89,13,242,0.15)] relative overflow-hidden">
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-primary/20 rounded-full blur-3xl transition-opacity group-hover:opacity-70 opacity-30"></div>
            <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-xl bg-[#2e1d4e] border border-primary/30 text-primary shadow-[0_0_15px_rgba(89,13,242,0.4)] group-hover:scale-110 transition-transform duration-300">
              <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 48" }}>trending_up</span>
            </div>
            <div className="flex flex-col gap-3 relative z-10">
              <h3 className="text-white text-xl font-bold leading-tight">Økt Margin</h3>
              <p className="text-slate-400 text-sm font-normal leading-relaxed">
                Optimaliser ressursbruk og reduser svinn med prediktiv AI-analyse som identifiserer kostnadsbesparelser i sanntid.
              </p>
            </div>
            <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-primary transition-all duration-500 group-hover:w-full"></div>
          </div>
          <div className="glass-card group rounded-2xl p-8 flex flex-col gap-6 transition-all duration-300 hover:-translate-y-2 hover:border-cyan-400/50 hover:shadow-[0_0_30px_rgba(34,211,238,0.15)] relative overflow-hidden">
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-cyan-500/20 rounded-full blur-3xl transition-opacity group-hover:opacity-70 opacity-30"></div>
            <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-xl bg-[#162a33] border border-cyan-400/30 text-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.4)] group-hover:scale-110 transition-transform duration-300">
              <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 48" }}>speed</span>
            </div>
            <div className="flex flex-col gap-3 relative z-10">
              <h3 className="text-white text-xl font-bold leading-tight">Akselerert Fremdrift</h3>
              <p className="text-slate-400 text-sm font-normal leading-relaxed">
                Strømlinjeform arbeidsflyten og forutsi forsinkelser før de inntreffer, slik at prosjektene leveres raskere enn planlagt.
              </p>
            </div>
            <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-cyan-400 transition-all duration-500 group-hover:w-full"></div>
          </div>
          <div className="glass-card group rounded-2xl p-8 flex flex-col gap-6 transition-all duration-300 hover:-translate-y-2 hover:border-emerald-400/50 hover:shadow-[0_0_30px_rgba(52,211,153,0.15)] relative overflow-hidden">
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-emerald-500/20 rounded-full blur-3xl transition-opacity group-hover:opacity-70 opacity-30"></div>
            <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-xl bg-[#142e25] border border-emerald-400/30 text-emerald-400 shadow-[0_0_15px_rgba(52,211,153,0.4)] group-hover:scale-110 transition-transform duration-300">
              <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 48" }}>eco</span>
            </div>
            <div className="flex flex-col gap-3 relative z-10">
              <h3 className="text-white text-xl font-bold leading-tight">Bærekraftige Valg</h3>
              <p className="text-slate-400 text-sm font-normal leading-relaxed">
                Ta datadrevne beslutninger som reduserer karbonavtrykket og materialforbruket gjennom hele byggeprosessen.
              </p>
            </div>
            <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-emerald-400 transition-all duration-500 group-hover:w-full"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
