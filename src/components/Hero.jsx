function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-24 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/40 to-transparent z-10"></div>
        <img className="w-full h-full object-cover" data-alt="A high-altitude, wide-angle cinematic shot of swirling white and light blue cumulus cloud formations against a deep azure sky." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCRRf9e4sGNZEhHGMHS0DFOxK-Cks8OfL0Us252y47YvUAjnX7kUsHGmEmiYDLGEkRzYYj5ChecODQlyIUhQlZWEbWBJ9LbCYe9UA738utZ1_dwF97OblNSUjN1o8omEXtliySSaVZvXWbqztFcGuzvRE7DCXhTVSWzS-RUb4qOTTn_j05WShyIcXJUkKEC56Wiklc1YEVvYukaSqZhiNuPPSR6vEHZqcLqbyB-jptRdHPbbhtSnZjc" />
      </div>
      <div className="relative z-20 max-w-container-max mx-auto px-margin-desktop w-full">
        <div className="max-w-2xl py-16">
          <span className="font-label-caps text-label-caps text-primary tracking-[0.2em] mb-4 block">JOINT TRAINING PROGRAM FOR SAMARICA AREA 2026</span>
          <h1 className="font-display-lg text-display-lg text-primary mb-6 leading-tight">Basic Meteorology Training</h1>
          <p className="font-body-md text-body-md text-on-surface-variant mb-10 max-w-lg">
            Empowering DRRM Practitioners of the SAMARICA AREA with Weather Intelligence. Gain technical expertise in atmospheric science to enhance disaster resilience and regional preparedness.
          </p>
          <div className="flex gap-4">
            <button className="bg-primary text-on-primary px-8 py-4 rounded-xl font-label-caps text-label-caps hover:shadow-lg transition-all flex items-center gap-2">
              View Training Video
            </button>
            <button className="bg-surface-container-lowest border border-outline-variant text-primary px-8 py-4 rounded-xl font-label-caps text-label-caps hover:bg-surface-container transition-all">
              View Participants
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
