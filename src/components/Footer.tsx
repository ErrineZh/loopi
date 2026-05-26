import { useState } from 'react'
import { Link } from 'react-router-dom'
import { landingMedia } from '../data/products'

export default function Footer() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    if (!email.trim()) return
    setSubmitted(true)
    setEmail('')
  }

  return (
    <footer id="contact" className="footer-wave bg-[#DEE0D2] pt-16 text-brown xl:pr-[365px]">
      <div className="mx-auto max-w-[1145px] px-5 pb-12 sm:px-10 lg:px-[82px]">
        <div className="grid gap-12 border-b border-brown/10 pb-12 md:grid-cols-[1.7fr_.8fr_.8fr_1fr]">
          <div>
            <h2 className="flex items-center gap-2 font-serif text-[24px] tracking-[-0.03em]">
              Let's stay in touch <HeartIcon />
            </h2>
            <p className="mt-5 max-w-[270px] font-sans text-[12px] leading-7 text-brown-light">
              Be the first to know about new drops, special offers, and little surprises.
            </p>
            {submitted ? (
              <p className="mt-6 text-sm text-sage-dark">Thanks! You are on the list.</p>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 flex h-12 max-w-[285px] overflow-hidden rounded-md bg-card">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="Your email address"
                  className="min-w-0 flex-1 bg-transparent px-4 font-sans text-[12px] outline-none placeholder:text-brown-light"
                />
                <button type="submit" aria-label="Join mailing list" className="flex w-12 items-center justify-center border-l border-border text-brown-light hover:text-sage">
                  <MailIcon />
                </button>
              </form>
            )}
          </div>

          <FooterLinks
            title="Shop"
            links={[
              { label: 'All Products', to: '/shop' },
              { label: 'Hair Clips', to: '/shop?category=hair-clips' },
              { label: 'Scrunchies', to: '/shop?category=scrunchies' },
              { label: 'Gift Sets', to: '/shop?category=gift-sets' },
              { label: 'Seasonal Drops', to: '/shop?new=true' },
            ]}
          />
          <FooterLinks
            title="Help"
            links={[
              { label: 'FAQ', to: '#' },
              { label: 'Shipping', to: '#' },
              { label: 'Returns', to: '#' },
              { label: 'Care Guide', to: '#' },
              { label: 'Contact Us', to: '#contact' },
            ]}
          />
          <div className="relative">
            <h3 className="mb-6 font-sans text-[12px] font-semibold">Follow us</h3>
            <div className="flex gap-5 text-brown-light">
              <InstagramIcon />
              <PinterestIcon />
              <TikTokIcon />
            </div>
            <img
              src={landingMedia.daisy}
              alt=""
              className="absolute -bottom-4 right-0 hidden h-[86px] w-[68px] rotate-[7deg] border-4 border-card object-cover shadow-md lg:block"
            />
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-5 pt-7 font-sans text-[11px] text-brown-light sm:flex-row">
          <p>&copy; 2024 Loopi Handmade</p>
          <FlowerIcon />
          <div className="flex gap-7">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms &amp; Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

function FooterLinks({ title, links }: { title: string; links: { label: string; to: string }[] }) {
  return (
    <div>
      <h3 className="mb-6 font-sans text-[12px] font-semibold">{title}</h3>
      <ul className="space-y-3 font-sans text-[12px] text-brown-light">
        {links.map((link) => (
          <li key={link.label}>
            {link.to.startsWith('/') ? <Link to={link.to}>{link.label}</Link> : <a href={link.to}>{link.label}</a>}
          </li>
        ))}
      </ul>
    </div>
  )
}

function HeartIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
      <path d="M20.7 5a5.1 5.1 0 0 0-7.2 0L12 6.5 10.5 5a5.1 5.1 0 1 0-7.2 7.2L12 21l8.7-8.8A5.1 5.1 0 0 0 20.7 5Z" />
    </svg>
  )
}

function MailIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M3 5h18v14H3z" />
      <path d="m4 6 8 7 8-7" />
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17 7h.01" />
    </svg>
  )
}

function PinterestIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
      <path d="M9 21c2-3 2-6 3-9" />
      <path d="M9 14c-2-5 1-9 5-9 4 0 6 3 5 7-1 5-6 6-7 3" />
      <path d="M12 2a10 10 0 1 0 6 18" />
    </svg>
  )
}

function TikTokIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M13 3v12a4 4 0 1 1-4-4" />
      <path d="M13 3c1 4 3 5 6 5" />
    </svg>
  )
}

function FlowerIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#849474" strokeWidth="1.35">
      <circle cx="12" cy="12" r="2" />
      <path d="M12 9C9 7 9 3 12 2c3 1 3 5 0 7ZM15 12c2-3 6-3 7 0-1 3-5 3-7 0ZM12 15c3 2 3 6 0 7-3-1-3-5 0-7ZM9 12c-2 3-6 3-7 0 1-3 5-3 7 0Z" />
    </svg>
  )
}
