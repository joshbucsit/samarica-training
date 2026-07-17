import { useState } from 'react'

function Contact() {
  const [fullName, setFullName] = useState('')
  const [organization, setOrganization] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState('idle') // 'idle' | 'sending' | 'sent'

  const handleSubmit = (e) => {
    e.preventDefault()
    if (status !== 'idle') return

    setStatus('sending')
    setTimeout(() => {
      setStatus('sent')
      setTimeout(() => {
        setStatus('idle')
        setFullName('')
        setOrganization('')
        setMessage('')
      }, 2000)
    }, 1000)
  }

  // Determine button styles and text based on status
  let btnText = 'SUBMIT MESSAGE'
  let btnClasses = 'w-full bg-primary text-on-primary py-4 rounded-xl font-label-caps text-label-caps tracking-widest transition-all'
  if (status === 'sending') {
    btnText = 'SENDING...'
    btnClasses += ' opacity-50'
  } else if (status === 'sent') {
    btnText = 'MESSAGE SENT'
    btnClasses = btnClasses.replace('bg-primary', 'bg-green-600')
  } else {
    btnClasses += ' hover:bg-on-primary-fixed-variant'
  }

  return (
    <section className="py-24 bg-surface-container" id="contact">
      <div className="max-w-container-max mx-auto px-margin-desktop">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
          <div>
            <h2 className="font-headline-lg text-headline-lg text-primary mb-6">Secretariat Information</h2>
            <p className="font-body-md text-on-surface-variant mb-8">For inquiries regarding registration, certificate issuance, or training logistics, please contact our dedicated program secretariat.</p>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <span className="material-symbols-outlined text-primary">location_on</span>
                <div>
                  <p className="font-bold text-primary">Office Address</p>
                  <p className="text-on-surface-variant">4th Floor, Regional DRRM Building, Administrative Complex, City Center</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="material-symbols-outlined text-primary">mail</span>
                <div>
                  <p className="font-bold text-primary">Email Support</p>
                  <p className="text-on-surface-variant">secretariat@meteorology-drrm.gov</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="material-symbols-outlined text-primary">call</span>
                <div>
                  <p className="font-bold text-primary">Phone Lines</p>
                  <p className="text-on-surface-variant">+63 (2) 8888-1234 | Mon-Fri 8:00 AM - 5:00 PM</p>
                </div>
              </div>
            </div>
          </div>
          <div className="glass-card p-10 rounded-2xl">
            <h3 className="font-headline-lg text-headline-lg-mobile text-primary mb-6">Send an Inquiry</h3>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div>
                <label className="font-label-caps text-label-caps text-secondary mb-2 block uppercase">Full Name</label>
                <input 
                  className="w-full bg-surface border border-outline-variant rounded-lg p-3 focus:ring-2 focus:ring-primary focus:border-primary transition-all" 
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                />
              </div>
              <div>
                <label className="font-label-caps text-label-caps text-secondary mb-2 block uppercase">Organization</label>
                <input 
                  className="w-full bg-surface border border-outline-variant rounded-lg p-3 focus:ring-2 focus:ring-primary focus:border-primary transition-all" 
                  type="text"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  required
                />
              </div>
              <div>
                <label className="font-label-caps text-label-caps text-secondary mb-2 block uppercase">Message</label>
                <textarea 
                  className="w-full bg-surface border border-outline-variant rounded-lg p-3 focus:ring-2 focus:ring-primary focus:border-primary transition-all" 
                  rows="4"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                ></textarea>
              </div>
              <button className={btnClasses} disabled={status === 'sending'}>
                {btnText}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
