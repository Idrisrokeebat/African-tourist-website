import { motion } from 'framer-motion'
import { FaCalendarAlt } from 'react-icons/fa'

const festivals = [
  {
    month: 'January',
    event: 'Timkat Festival',
    location: 'Ethiopia',
    description: 'Colorful Epiphany celebrations with music, processions, and ancient church art.'
  },
  {
    month: 'March',
    event: 'Lamu Cultural Festival',
    location: 'Kenya',
    description: 'Swahili storytelling, dhow races, and vibrant island traditions.'
  },
  {
    month: 'April',
    event: 'Marrakech International Film Festival',
    location: 'Morocco',
    description: 'A cinematic celebration of African stories, global auteurs, and red-carpet glamour.'
  },
  {
    month: 'August',
    event: 'Calabar Carnival',
    location: 'Nigeria',
    description: 'West Africa’s biggest street party with parades, music, and costume spectacle.'
  },
  {
    month: 'September',
    event: 'Zanzibar International Festival',
    location: 'Tanzania',
    description: 'A cultural fusion of music, food, crafts, and coastal celebration.'
  },
  {
    month: 'October',
    event: 'Chale Wote Street Art Festival',
    location: 'Ghana',
    description: 'Urban art, street performances, and Ghanaian creative culture on Accra’s streets.'
  }
]

export default function FestivalCalendar() {
  return (
    <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="space-y-8">
      <section className="rounded-3xl border border-white/10 bg-slate-900/80 p-8 shadow-2xl shadow-slate-950/40">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-amber-400/10 px-4 py-2 text-sm text-amber-300">
              <FaCalendarAlt /> Festival calendar
            </p>
            <h1 className="mt-4 text-4xl font-semibold text-white">African cultural events throughout the year</h1>
            <p className="mt-4 max-w-3xl text-slate-300">
              Plan your next trip around the continent’s most vibrant festivals, from coast to savannah and city to desert.
            </p>
          </div>
        </div>
      </section>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {festivals.map((festival) => (
          <article key={festival.event} className="rounded-3xl border border-white/10 bg-slate-950/90 p-6 shadow-lg shadow-slate-950/20">
            <p className="text-sm uppercase tracking-[0.3em] text-amber-300">{festival.month}</p>
            <h2 className="mt-4 text-2xl font-semibold text-white">{festival.event}</h2>
            <p className="mt-3 text-slate-300">{festival.description}</p>
            <p className="mt-5 text-sm font-semibold text-slate-100">Location: {festival.location}</p>
          </article>
        ))}
      </div>
    </motion.div>
  )
}
