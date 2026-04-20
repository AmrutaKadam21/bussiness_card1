import './App.css'

function App() {

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text)
    alert(`Copied: ${text}`)
  }

  const handleEmail = () => {
    window.open("mailto:hr@smartmatrixds.com", '_self')
  }

  const handleCall = () => {
    window.location.href = "tel:+919112108484"
  }

  const handleWhatsApp = () => {
    window.open("https://wa.me/919112108484", '_blank')
  }

  const handleNavigate = () => {
    const address = encodeURIComponent("Office No. 102-B, First Floor, Ganesham Commercial -A, Survey No. 21/18-21/24, BRTS Road, Pimple Saudagar, Pune- 411027")
    window.open(`https://maps.google.com/?q=${address}`, '_blank')
  }

  const handleLinkedIn = () => {
    window.open("https://www.linkedin.com/company/smartmatrix-digital-services-pvt-ltd/", '_blank')
  }

  const handleCompanyProfile = () => {
    window.open("https://smartmatrixds.com", '_blank')
  }

return (
  <div className="min-h-screen flex items-center justify-center p-4" style={{position: 'relative'}}>
    <div style={{position: 'fixed', inset: 0, backgroundImage: 'url(https://media.istockphoto.com/vectors/floral-orange-retro-style-colorful-wallpaper-background-vector-id1036933892?k=20&m=1036933892&s=612x612&w=0&h=O2B420JXB1la3z0HT29mKzQLSRtIrdPw_aX2dxYznd0=)', backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.35, zIndex: 0}} />
    <div style={{position: 'fixed', inset: 0, background: 'rgba(255,237,213,0.55)', zIndex: 1}} />

    {/* CARD — double orange border */}
    <div className="card-enter w-full max-w-md rounded-2xl p-5 space-y-4"
      style={{
        position: 'relative', zIndex: 2, background: '#ffffff',
        border: '1.5px solid rgba(234,88,12,0.3)',
        boxShadow: '0 8px 40px rgba(234,88,12,0.18)'
      }}>

      {/* Logo */}
      <div className="flex justify-center pt-1">
        <div className="logo-pop" style={{width: 72, height: 72}}>
          <img src="https://smartmatrixds.com/assets/smart_logo-Jt0au3tU.webp" alt="Logo" style={{width: '100%', height: '100%', objectFit: 'cover'}} />
        </div>
      </div>

      {/* Header */}
      <div className="text-center">
        <h2 className="text-xl font-semibold" style={{color: '#1c1917'}}>Ajay Wadatkar</h2>
        <p className="text-sm mt-0.5" style={{color: '#ea580c'}}>Business Development Manager</p>
        <p className="text-xs mt-0.5" style={{color: '#6b7280'}}>Smart Matrix Pvt. Ltd.</p>
      </div>

      {/* Email */}
      <div className="row-section p-4 rounded-xl flex justify-between items-center" style={{background: '#fafafa', border: '1px solid #f0f0f0'}}>
        <div>
          <p className="text-xs mb-0.5" style={{color: '#9ca3af'}}>Email</p>
          <p className="text-sm" style={{color: '#1c1917'}}>hr@smartmatrixds.com</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => copyToClipboard("hr@smartmatrixds.com")} className="btn-grey px-3 py-1 rounded-md text-sm" style={{background: '#f3f4f6', color: '#6b7280', border: '1.5px solid #e5e7eb'}}>Copy</button>
          <button onClick={handleEmail} className="btn-orange px-3 py-1 rounded-md text-sm font-medium" style={{background: '#fff7ed', color: '#ea580c', border: '1.5px solid #ea580c'}}>Email</button>
        </div>
      </div>

      {/* Phone */}
      <div className="row-section p-4 rounded-xl flex justify-between items-center" style={{background: '#fafafa', border: '1px solid #f0f0f0'}}>
        <div>
          <p className="text-xs mb-0.5" style={{color: '#9ca3af'}}>Phone</p>
          <p className="text-sm" style={{color: '#1c1917'}}>+91 9112108484</p>
        </div>
        <div className="flex gap-2">
          <button onClick={handleCall} className="btn-grey px-3 py-1 rounded-md text-sm" style={{background: '#f3f4f6', color: '#6b7280', border: '1.5px solid #e5e7eb'}}>Call</button>
          <button onClick={handleWhatsApp} className="btn-orange px-3 py-1 rounded-md text-sm font-medium" style={{background: '#fff7ed', color: '#ea580c', border: '1.5px solid #ea580c'}}>WhatsApp</button>
        </div>
      </div>

      {/* Website + Office */}
      <div className="row-section p-4 rounded-xl space-y-3" style={{background: '#fafafa', border: '1px solid #f0f0f0'}}>
        <div>
          <p className="text-xs mb-0.5" style={{color: '#9ca3af'}}>Website</p>
          <a href="https://smartmatrixds.com" target="_blank" rel="noreferrer" className="text-sm" style={{color: '#ea580c'}}>https://smartmatrixds.com</a>
        </div>
        <div className="flex justify-between items-center">
          <div>
            <p className="text-xs mb-0.5" style={{color: '#9ca3af'}}>Office</p>
            <p className="text-sm leading-snug" style={{color: '#1c1917'}}>Office No. 102-B, First Floor,<br />Ganesham Commercial-A, BRTS Road,<br />Pimple Saudagar, Pune 411027</p>
          </div>
          <button onClick={handleNavigate} className="btn-orange px-3 py-2 rounded-lg text-sm font-medium ml-3" style={{background: '#fff7ed', color: '#ea580c', border: '1.5px solid #ea580c'}}>Navigate</button>
        </div>
      </div>

      {/* LinkedIn */}
      <div className="row-section p-4 rounded-xl flex justify-between items-center" style={{background: '#fafafa', border: '1px solid #f0f0f0'}}>
        <div>
          <p className="text-xs mb-0.5" style={{color: '#9ca3af'}}>LinkedIn</p>
          <p className="text-sm" style={{color: '#1c1917'}}>Smart Matrix </p>
        </div>
        <button onClick={handleLinkedIn} className="btn-orange px-3 py-1 rounded-md text-sm font-medium" style={{background: '#fff7ed', color: '#ea580c', border: '1.5px solid #ea580c'}}>LinkedIn</button>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-2">
        <button onClick={handleCompanyProfile} className="btn-solid flex-1 py-2.5 rounded-lg text-sm font-medium text-white" style={{background: 'linear-gradient(135deg, #c2410c, #ea580c)', boxShadow: '0 2px 12px rgba(234,88,12,0.3)', border: '2px solid #ea580c'}}>Company Profile</button>
      </div>

      <div className="flex gap-2">
        <button onClick={handleWhatsApp} className="btn-solid flex-1 py-2.5 rounded-lg text-sm font-medium text-white" style={{background: 'linear-gradient(135deg, #c2410c, #ea580c)', boxShadow: '0 2px 12px rgba(234,88,12,0.3)', border: '2px solid #ea580c'}}>WhatsApp</button>
      </div>

      {/* Footer */}
      <div className="pt-3 text-center" style={{borderTop: '2px solid #fed7aa'}}>
        <h2 className="font-semibold text-sm" style={{color: '#1c1917'}}>Smart Matrix Pvt. Ltd.</h2>
        <p className="text-xs mt-1" style={{color: '#9ca3af'}}>Office No. 102-B, First Floor, Ganesham Commercial-A, BRTS Road, Pimple Saudagar, Pune 411027</p>
        <div className="flex justify-center gap-4 mt-3 text-xs" style={{color: '#ea580c'}}>
          <button onClick={handleEmail} className="footer-link">Email</button>
          <button onClick={handleCall} className="footer-link">Call</button>
          <button onClick={handleWhatsApp} className="footer-link">WhatsApp</button>
        </div>
      </div>

    </div>
  </div>
)
}
export default App