export default function Projects() {
  return (
    <section className="relative z-10 py-20 bg-[#161023]/50 border-t border-white/5 backdrop-blur-sm">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h3 className="text-2xl font-bold text-white mb-2">Siste Prosjekter</h3>
            <p className="text-gray-400 max-w-md">Se hvordan vår AI-teknologi integreres sømløst i moderne byggeplasser over hele Norge.</p>
          </div>
          <button className="text-primary font-bold text-sm flex items-center gap-1 hover:gap-2 transition-all" aria-label="Se alle prosjekter">
            Se alle prosjekter <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </button>
        </div>
        <div className="@container">
          <div className="w-full gap-4 grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 h-auto md:h-[500px]">
            <div className="relative group md:col-span-2 md:row-span-2 rounded-2xl overflow-hidden border border-white/10 bg-gray-800">
              <div className="absolute inset-0 bg-center bg-cover bg-no-repeat transition-transform duration-700 group-hover:scale-105" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBzHjRzKCg5YbXSBkV_l2v_5yL5vZomnHvBoe4m26R4eSMYiz5U5hECFY5QuzBy1pkgO92nv4gvVUpnYAl0eWyRD2RQoJx9876BsvE1G-Zms0OTvTq_n__4aF-oqmurdFHyiqghQhi5SrfgkpZIDCXUNBRH2t90Au1p-MktKLX0YQfuC9C-Avia1pJ_zHIqjq_jP5PDBxsD3CrjIyMDK9LcTkCIueozJL5YrLtOtyyV-q6Q_Rsa0L414lXVMYspsV7PW68ar7si_5_w')" }} role="img" aria-label="Modern high-rise construction site at dusk with blue lighting"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#161023] via-transparent to-transparent opacity-90"></div>
              <div className="absolute bottom-0 left-0 p-8">
                <div className="inline-block px-2 py-1 bg-primary/80 backdrop-blur-sm rounded mb-2 text-[10px] font-bold tracking-widest uppercase">Oslo S</div>
                <h4 className="text-2xl font-bold text-white mb-1">Bjørvika Utvikling</h4>
                <p className="text-sm text-gray-300">Total digitalisering med KIBygg Core</p>
              </div>
            </div>
            <div className="relative group rounded-2xl overflow-hidden border border-white/10 bg-gray-800 h-64 md:h-auto">
              <div className="absolute inset-0 bg-center bg-cover bg-no-repeat transition-transform duration-700 group-hover:scale-105" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDBqqRN2cq3qOmJYkd41R_mLlkFYjYZ6BgfF5DSaeu0jAOw-QD5YUTUfAUBTnZli9fFnWpShQL47cs-2EgBzu372lJmkRbh-WFPK4FK87xEutSRDcZr3WmDGiZHI0fbjxodQDmUER73gDmRDCuL8jDNnDO5hiYtLSmHijDlb4a2e-sbKIf-ob545lVrQOhyF6Mv-HQMbSG6732PFACKmZOb_AONIdQqC8_yMLu16ReokK1EJuO1fbd2aIPoCanb9MtHsarBHyUlYCZY')" }} role="img" aria-label="Engineer using a digital tablet with blueprints on a construction site"></div>
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors"></div>
              <div className="absolute bottom-4 left-4">
                <h4 className="text-lg font-bold text-white">Smart HMS</h4>
              </div>
            </div>
            <div className="relative group rounded-2xl overflow-hidden border border-white/10 bg-gray-800 h-64 md:h-auto">
              <div className="absolute inset-0 bg-center bg-cover bg-no-repeat transition-transform duration-700 group-hover:scale-105" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuA3o39fOX06TKdO5lU4KvB7HFKOLkZiTgBOpPquoVy7G0DisKew8MRp9h2vWQWFTmbVRqQ5FR4fLMiCMdB8Ystu9uHJQhxqDYUWYi-vVClLRiRfMJaedYEr2w7DgM6NaBqswK_l2hmFSfwIyPI7CN8kuLx5EyXL1iCMSo7sWGY9TvctjWiz1RLMLmsc754eh8FN4BttdoPsXZIqHsCjEUKMBTCVQSC6DMWWk7rZXfbHSwkYO1I1HdgEjCmSfBqsPLri2tnAhWxoShlA')" }} role="img" aria-label="Close up of AI data analysis on a monitor screen showing graphs"></div>
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors"></div>
              <div className="absolute bottom-4 left-4">
                <h4 className="text-lg font-bold text-white">Kostnadsanalyse</h4>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
