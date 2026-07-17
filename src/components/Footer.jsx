function Footer() {
  return (
    <footer className="bg-tertiary dark:bg-on-tertiary-fixed-variant w-full pt-16 pb-8 border-t border-outline-variant/10">
      <div className="max-w-container-max mx-auto px-margin-desktop">
        <div className="flex flex-col md:flex-row justify-between items-start mb-16 gap-12">
          <div className="max-w-xs">
            <span className="font-headline-lg text-headline-lg text-tertiary-fixed block mb-4 uppercase">METEOROLOGY DRRM</span>
            <p className="font-body-md text-tertiary-fixed/70">Professional training hub for climate intelligence and disaster resilience practitioners.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-2 gap-16">
            <div>
              <h4 className="font-label-caps text-label-caps text-tertiary-fixed mb-6 opacity-50 uppercase">Legal</h4>
              <ul className="space-y-4">
                <li><a className="font-body-md text-tertiary-fixed/70 hover:text-tertiary-fixed hover:underline transition-all" href="#">Privacy Policy</a></li>
                <li><a className="font-body-md text-tertiary-fixed/70 hover:text-tertiary-fixed hover:underline transition-all" href="#">Terms of Service</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-label-caps text-label-caps text-tertiary-fixed mb-6 opacity-50 uppercase">Portals</h4>
              <ul className="space-y-4">
                <li><a className="font-body-md text-tertiary-fixed/70 hover:text-tertiary-fixed hover:underline transition-all" href="#">MDRRMO SAN JOSE</a></li>
                <li><a className="font-body-md text-tertiary-fixed/70 hover:text-tertiary-fixed hover:underline transition-all" href="#">MDRRMO SAN JOSE</a></li>
                <li><a className="font-body-md text-tertiary-fixed/70 hover:text-tertiary-fixed hover:underline transition-all" href="#">MDRRMO SAN JOSE</a></li>
                <li><a className="font-body-md text-tertiary-fixed/70 hover:text-tertiary-fixed hover:underline transition-all" href="#">MDRRMO SAN JOSE</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="border-t border-tertiary-fixed/10 pt-8 text-center md:text-left">
          <p className="font-body-md text-body-md text-tertiary-fixed/70">© 2026 SAMARICA Training Collaboration. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
