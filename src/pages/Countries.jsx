import { motion } from 'framer-motion'
import CountryCard from '../components/CountryCard'
import { countries } from '../data/countries'

export default function Countries() {
  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="rounded-3xl border border-white/5 bg-slate-900/80 p-8 shadow-2xl shadow-slate-950/40"
      >
        <h1 className="text-4xl font-semibold text-white">African Countries Explorer</h1>
        <p className="mt-4 max-w-3xl text-slate-300">
          Explore destinations, safari parks, heritage sites, and culinary journeys across Africa’s most iconic regions.
        </p>
      </motion.div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {countries.map((country) => (
          <CountryCard key={country.id} country={country} />
        ))}
      </div>
    </div>
  )
}
