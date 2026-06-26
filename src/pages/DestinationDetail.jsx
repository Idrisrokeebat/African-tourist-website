import { useMemo } from 'react'
import { useParams, Link } from 'react-router-dom'
import { countries } from '../data/countries'
import DestinationMap from '../components/DestinationMap'
import BookingForm from '../components/BookingForm'
import { motion } from 'framer-motion'

export default function DestinationDetail() {
  const { countryId } = useParams()
  const country = useMemo(() => countries.find((item) => item.id === countryId), [countryId])

  if (!country) {
    return (
      <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-10 text-center shadow-2xl shadow-slate-950/40">
        <h1 className="text-4xl font-semibold text-white">Destination not found</h1>
        <p className="mt-4 text-slate-300">Please choose another African destination from the explorer.</p>
        <Link to="/countries" className="mt-6 inline-flex rounded-full bg-amber-300 px-6 py-3 text-sm font-semibold text-slate-950 hover:bg-amber-200">
          Back to countries
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="rounded-3xl border border-white/10 bg-slate-900/80 p-8 shadow-2xl shadow-slate-950/40">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-5">
            <span className="inline-flex rounded-full bg-amber-300/10 px-4 py-2 text-xs uppercase tracking-[0.3em] text-amber-300">{country.region}</span>
            <h1 className="text-4xl font-semibold text-white">{country.attraction}</h1>
            <p className="max-w-3xl text-slate-300">{country.description}</p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-white/10 bg-slate-950/90 p-5">
                <p className="text-sm text-slate-400">Festival highlight</p>
                <p className="mt-3 text-lg font-semibold text-white">{country.festival}</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-slate-950/90 p-5">
                <p className="text-sm text-slate-400">Local cuisine</p>
                <p className="mt-3 text-lg font-semibold text-white">{country.food}</p>
              </div>
            </div>
          </div>
          <div className="overflow-hidden rounded-[2rem] bg-slate-950 shadow-inner shadow-black/20">
            <img src={country.image} alt={country.name} className="h-full w-full object-cover" />
          </div>
        </div>
      </motion.section>

      <div className="grid gap-8 xl:grid-cols-[1.1fr_0.9fr]">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }} className="space-y-6 rounded-3xl border border-white/10 bg-slate-900/80 p-8 shadow-2xl shadow-slate-950/40">
          <h2 className="text-3xl font-semibold text-white">What to expect</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {country.highlights.map((item) => (
              <div key={item} className="rounded-3xl border border-white/10 bg-slate-950/90 p-5 text-slate-300">
                <p className="font-semibold text-white">{item}</p>
                <p className="mt-2 text-sm text-slate-400">A signature moment for your African itinerary.</p>
              </div>
            ))}
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {country.hotels.map((hotel) => (
              <div key={hotel} className="rounded-3xl border border-white/10 bg-slate-950/90 p-5 text-slate-200">
                <p className="font-semibold text-white">{hotel}</p>
                <p className="mt-2 text-sm text-slate-400">Handpicked comfort near your top attraction.</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }} className="space-y-6">
          <DestinationMap position={country.map} label={country.name} />
          <BookingForm />
        </motion.div>
      </div>
    </div>
  )
}
