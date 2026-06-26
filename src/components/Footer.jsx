import { Link } from 'react-router-dom'
import { FaInstagram, FaTwitter, FaFacebookF } from 'react-icons/fa'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950/95 px-4 py-10 text-slate-400 backdrop-blur-xl md:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-xl font-semibold text-white">African Tourist Explorer</h2>
          <p className="mt-3 max-w-md text-sm text-slate-400">
            A soulful travel platform designed to highlight Africa’s diverse landscapes, adventures, festivals, and culinary heritage.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <Link to="/countries" className="text-sm font-medium text-slate-200 hover:text-amber-300">
            Destinations
          </Link>
          <Link to="/contact" className="text-sm font-medium text-slate-200 hover:text-amber-300">
            Contact
          </Link>
          <div className="flex items-center gap-3 text-slate-300">
            <FaInstagram className="h-4 w-4" />
            <FaTwitter className="h-4 w-4" />
            <FaFacebookF className="h-4 w-4" />
          </div>
        </div>
      </div>
      <div className="mt-10 text-center text-xs text-slate-500">
        © 2026 African Tourist Explorer. Crafted for unforgettable journeys.
      </div>
    </footer>
  )
}
