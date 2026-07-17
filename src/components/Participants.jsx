const participants = [
  { name: "James Arante", role: "MDRRMO Officer", src: "/photos/participants/1.png" },
  { name: "Maria Clara", role: "Lead Responder", src: "/photos/participants/2.png" },
  { name: "Robert Chen", role: "Safety Specialist", src: "/photos/participants/3.png" },
  { name: "Anita Lopez", role: "City Planner", src: "/photos/participants/4.png" },
  { name: "Samuel Kim", role: "Data Analyst", src: "/photos/participants/5.png" },
  { name: "Diana Ross", role: "Local Chief", src: "/photos/participants/6.png" },
  { name: "Victor Hugo", role: "Barangay Lead", src: "/photos/participants/7.png" },
  { name: "Sarah Jenkins", role: "Operations Chief", src: "/photos/participants/8.png" },
  { name: "Michael Chang", role: "Rescue Staff", src: "/photos/participants/9.png" },
  { name: "Emily Watson", role: "Logistics Officer", src: "/photos/participants/10.png" },
  { name: "David Miller", role: "Communications Specialist", src: "/photos/participants/11.png" },
  { name: "Jessica Taylor", role: "Weather Monitor", src: "/photos/participants/12.png" },
  { name: "John Santos", role: "Emergency Coordinator", src: "/photos/participants/13.png" },
  { name: "Jane dela Cruz", role: "Health Officer", src: "/photos/participants/14.png" },
  { name: "Alex Mercer", role: "GIS Analyst", src: "/photos/participants/15.png" },
  { name: "Lisa Anderson", role: "Planning Officer", src: "/photos/participants/16.png" },
  { name: "Brian O'Connor", role: "Rescue Staff", src: "/photos/participants/17.png" },
  { name: "Rachel Valenzuela", role: "Logistics Officer", src: "/photos/participants/18.png" },
  { name: "Carlos Ramos", role: "Barangay Lead", src: "/photos/participants/19.png" },
  { name: "Yuki Tanaka", role: "Data Analyst", src: "/photos/participants/20.png" },
  { name: "Marcus Aurelius", role: "Safety Specialist", src: "/photos/participants/21.png" },
  { name: "Angela Aquino", role: "Local Chief", src: "/photos/participants/22.png" },
  { name: "Tony Stark", role: "Operations Chief", src: "/photos/participants/23.png" },
  { name: "Bruce Banner", role: "City Planner", src: "/photos/participants/24.png" },
  { name: "Clark Kent", role: "Communications Specialist", src: "/photos/participants/25.png" },
  { name: "Peter Parker", role: "Rescue Staff", src: "/photos/participants/26.png" },
  { name: "Diana Prince", role: "Emergency Coordinator", src: "/photos/participants/27.png" },
  { name: "Barry Allen", role: "Lead Responder", src: "/photos/participants/28.png" },
  { name: "Arthur Curry", role: "Weather Monitor", src: "/photos/participants/29.png" },
  { name: "Victor Stone", role: "GIS Analyst", src: "/photos/participants/30.png" },
  { name: "Hal Jordan", role: "Safety Specialist", src: "/photos/participants/31.png" },
  { name: "Bruce Wayne", role: "Planning Officer", src: "/photos/participants/32.png" },
  { name: "Selina Kyle", role: "Logistics Officer", src: "/photos/participants/33.png" },
  { name: "Lois Lane", role: "Communications Specialist", src: "/photos/participants/34.png" },
  { name: "Lex Luthor", role: "City Planner", src: "/photos/participants/35.png" },
  { name: "Oliver Queen", role: "Local Chief", src: "/photos/participants/36.png" },
  { name: "Barry Allen", role: "Rescue Staff", src: "/photos/participants/37.png" },
  { name: "Steve Rogers", role: "Operations Chief", src: "/photos/participants/38.png" },
  { name: "Natasha Romanoff", role: "Safety Specialist", src: "/photos/participants/39.png" },
  { name: "Clint Barton", role: "Lead Responder", src: "/photos/participants/40.png" },
  { name: "Thor Odinson", role: "Weather Monitor", src: "/photos/participants/41.png" },
  { name: "Wanda Maximoff", role: "Planning Officer", src: "/photos/participants/42.png" },
  { name: "Vision Stark", role: "Data Analyst", src: "/photos/participants/43.png" },
  { name: "Sam Wilson", role: "Rescue Staff", src: "/photos/participants/44.png" },
  { name: "Bucky Barnes", role: "Logistics Officer", src: "/photos/participants/45.png" },
  { name: "Stephen Strange", role: "Emergency Coordinator", src: "/photos/participants/46.png" },
  { name: "Carol Danvers", role: "Local Chief", src: "/photos/participants/47.png" },
  { name: "T'Challa King", role: "City Planner", src: "/photos/participants/48.png" },
  { name: "Peter Quill", role: "Rescue Staff", src: "/photos/participants/49.png" },
  { name: "Gamora Zen", role: "Safety Specialist", src: "/photos/participants/50.png" },
  { name: "Drax Destroyer", role: "Lead Responder", src: "/photos/participants/51.png" },
  { name: "Groot Wood", role: "Barangay Lead", src: "/photos/participants/52.png" },
  { name: "Rocket Raccoon", role: "Operations Chief", src: "/photos/participants/53.png" },
  { name: "Nebula Blue", role: "Data Analyst", src: "/photos/participants/54.png" },
  { name: "Mantis Mind", role: "Health Officer", src: "/photos/participants/55.png" },
  { name: "Yuri Boyka", role: "Safety Officer", src: "/photos/participants/56.png" },
  { name: "John Wick", role: "Rescue Lead", src: "/photos/participants/57.png" },
  { name: "Winston Scott", role: "MDRRMO Director", src: "/photos/participants/58.png" }
]

function Participants() {
  return (
    <section className="py-24 bg-surface-container-lowest" id="participants">
      <div className="max-w-container-max mx-auto px-margin-desktop">
        <div className="text-center mb-16">
          <span className="font-label-caps text-label-caps text-primary mb-2 block">PRACTITIONERS</span>
          <h2 className="font-headline-lg text-headline-lg text-primary">Training Participants</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {participants.map(p => (
            <div key={p.name} className="bg-surface p-4 border border-outline-variant/30 rounded-lg flex items-center gap-4 hover:border-primary transition-all duration-300 hover:shadow-md cursor-default relative group">
              <img
                className="w-12 h-12 rounded-full object-cover border-2 border-surface-container-high shadow-sm"
                src={p.src}
                alt={`${p.name} headshot`}
              />
              <div>
                <h4 className="font-body-md text-primary font-bold leading-none mb-1">{p.name}</h4>
                <span className="font-label-caps text-[10px] text-secondary tracking-wider">{p.role}</span>
              </div>

              {/* Floating Large Hover Preview */}
              <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-3 opacity-0 scale-90 pointer-events-none group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 ease-out z-50 bg-surface-container-lowest p-3 border border-outline-variant/30 rounded-xl shadow-2xl flex flex-col items-center gap-2">
                <img
                  className="w-64 h-64 rounded-lg object-cover border border-outline-variant/20 atmospheric-shadow"
                  src={p.src}
                  alt={`${p.name} large headshot`}
                />
                <span className="font-label-caps text-[9px] text-secondary tracking-widest">{p.role}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Participants

