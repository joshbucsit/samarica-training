const speakers = [
  {
    name: 'Engr. Rosalina',
    role: 'PHD. ATMOSPHERIC SCIENCE',
    desc: 'Expert in tropical cyclone dynamics and early warning warning systems with 20 years of field experience.',
    src: '/photos/resource-speakers/rp (2).png'
  },
  {
    name: 'Joemark C',
    role: 'DRRM COORDINATOR',
    desc: 'Specializes in translating meteorological data into actionable community preparedness plans.',
    src: '/photos/resource-speakers/rp (1).png'
  },
  {
    name: 'Niever Bonifacio',
    role: 'CLIMATE ANALYST',
    desc: 'Lead researcher on regional climate patterns and long-term drought forecasting models.',
    src: '/photos/resource-speakers/rp (3).png'
  },
  {
    name: 'Dr. Experanza',
    role: 'WEATHER FORECASTER',
    desc: 'Expert in convective storm modeling, satellite meteorology, and radar-based severe weather analysis.',
    src: '/photos/resource-speakers/rp (4).png'
  }
]

function Speakers() {
  return (
    <section className="py-24 bg-surface" id="speakers">
      <div className="max-w-container-max mx-auto px-margin-desktop">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
          <div>
            <span className="font-label-caps text-label-caps text-primary border-l-4 border-primary pl-4 mb-2 block">RESOURCE SPEAKER</span>
            <h2 className="font-headline-lg text-headline-lg text-primary">Expert Resource Speakers</h2>
          </div>
          <p className="font-body-md text-on-surface-variant max-w-sm">Leading meteorologists and risk management experts from across the region.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
          {speakers.map(speaker => (
            <div key={speaker.name} className="glass-card atmospheric-shadow p-8 rounded-xl flex flex-col items-center text-center hover:border-primary transition-all duration-300">
              <img
                className="w-32 h-32 rounded-full object-cover mb-6 border-4 border-surface-container-high shadow-inner"
                data-alt={`${speaker.name} profile`}
                src={speaker.src}
              />
              <span className="font-label-caps text-label-caps text-primary mb-2 text-[10px] tracking-wider">{speaker.role}</span>
              <h3 className="font-headline-lg text-headline-lg text-primary mb-4 text-xl">{speaker.name}</h3>
              <p className="font-body-md text-body-md text-on-surface-variant text-sm leading-relaxed">{speaker.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Speakers

