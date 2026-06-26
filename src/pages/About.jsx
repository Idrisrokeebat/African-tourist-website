import { motion } from 'framer-motion'
import { FaLeaf, FaUtensils, FaBuilding } from 'react-icons/fa'

export default function About() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      className="space-y-8"
    >
      <section className="rounded-3xl border border-white/10 bg-slate-900/80 p-8 shadow-2xl shadow-slate-950/40">
        <h1 className="text-4xl font-semibold text-white">About African Tourist Explorer</h1>
        <p className="mt-4 max-w-3xl text-slate-300">
          Built to inspire travelers with an extraordinary African experience, this site blends culture, nature, and local flavor into a stylish destination guide.
        </p>
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        {[
          {
            icon: <FaLeaf className="h-6 w-6 text-emerald-300" />,
            title: 'Authentic journeys',
            description: 'Explore real places with immersive travel details and curated regional stories.'
          },
          {
            icon: <FaUtensils className="h-6 w-6 text-amber-300" />,
            title: 'Food & festivals',
            description: 'Taste the best local dishes and discover cultural moments across the continent.'
          },
          {
            icon: <FaBuilding className="h-6 w-6 text-cyan-300" />,
            title: 'Style & stories',
            description: 'A modern visual design with world-class travel inspiration, built for explorers.'
          }
        ].map((item) => (
          <div key={item.title} className="rounded-3xl border border-white/10 bg-slate-950/90 p-8 text-slate-300">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-white/5">
              {item.icon}
            </div>
            <h2 className="mt-6 text-2xl font-semibold text-white">{item.title}</h2>
            <p className="mt-3 text-sm leading-7">{item.description}</p>
          </div>
        ))}
      </section>
    </motion.div>
  )
}
