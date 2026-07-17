const partners = [
  { name: 'SAN JOSE', src: '/photos/mdrrmo/sanjose.png', alt: 'San Jose MDRRMO Logo' },
  { name: 'MAGSAYSAY', src: '/photos/mdrrmo/magsaysay.png', alt: 'Magsaysay MDRRMO Logo' },
  { name: 'RIZAL', src: '/photos/mdrrmo/rizal.png', alt: 'Rizal MDRRMO Logo' },
  { name: 'CALINTAAN', src: '/photos/mdrrmo/calintaan.png', alt: 'Calintaan MDRRMO Logo' }
]

function Partners() {
  return (
    <section className="bg-surface-container-low py-12">
      <div className="max-w-container-max mx-auto px-margin-desktop">
        <p className="text-center font-label-caps text-label-caps text-outline mb-8 tracking-[0.15em]">COLLABORATING PARTNERS</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-items-center opacity-70">
          {partners.map(partner => (
            <div key={partner.name} className="flex flex-col items-center gap-3 text-center">
              <img 
                className="h-20 w-20 object-contain hover:scale-[1.2] transition-transform duration-300 cursor-pointer" 
                data-alt={partner.alt} 
                src={partner.src} 
              />
              <span className="font-label-caps text-[11px] text-primary font-bold tracking-wider">{partner.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Partners

