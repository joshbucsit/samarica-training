function Video() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-primary-container z-0"></div>
      <div className="relative z-10 max-w-container-max mx-auto px-margin-desktop">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-headline-lg text-headline-lg text-on-primary-container mb-4">Training Overview Presentation</h2>
            <p className="font-body-md text-on-primary-container/80">A 5-minute executive summary of the Basic Meteorology Training curriculum and its impact on DRRM strategies.</p>
          </div>
          <div className="aspect-video bg-inverse-surface rounded-2xl shadow-2xl overflow-hidden group cursor-pointer relative">
            <img className="w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-700" data-alt="A cinematic wide shot of a modern disaster command center with weather maps on screens." src="https://lh3.googleusercontent.com/aida-public/AB6AXuB5LVtEnJheZ-qqbDsBKSubSdUPuRO9TyK0VrFj3Z0QtELFyYYDxJ3AKjUc1GKUOdZeV9UuQGZgqFtfXZZM4uwCJucfIfuH8MDxlj83aaGzR0lDvf3zrb0m8thGiHSoH6I7gNGrGtHxIpvDy5Aqve9cHSwJ80-9COXyE2TfPR7FRMMYuxjYYrDQvOchoDy34-wvva0layzr3YnZwlpo1LL3lASMZfo4BraglmWfxvYh41AaAAO6iFjd"/>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-20 h-20 bg-primary-fixed text-on-primary-fixed rounded-full flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-[40px]" style={{ fontVariationSettings: "'FILL' 1" }}>play_arrow</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Video
