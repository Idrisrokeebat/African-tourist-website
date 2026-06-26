import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FaGlobeAfrica, FaMapMarkedAlt, FaCameraRetro, FaMountain } from 'react-icons/fa'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import { countries } from '../data/countries'
import CountryCard from '../components/CountryCard'

export default function Home() {
  return (
    <div className="space-y-10">
      <section className="relative overflow-hidden rounded-3xl border border-white/5 bg-slate-900/80 p-8 shadow-2xl shadow-slate-950/40 backdrop-blur-xl md:p-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]"
        >
          <div className="space-y-6">
            <p className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-4 py-2 text-sm text-emerald-200">
              <FaGlobeAfrica /> African Destinations
            </p>
            <h1 className="max-w-3xl text-4xl font-semibold text-white sm:text-5xl">
              Discover the soul of Africa through culture, safari, coastlines, and city lights.
            </h1>
            <p className="max-w-2xl text-slate-300">
              Explore a modern travel gallery built for African adventures from Sahara dunes to tropical islands, ancient kingdoms,
              festival rhythms, and luxury escapes.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/countries"
                className="rounded-full bg-amber-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-amber-400/20 hover:bg-amber-300"
              >
                Explore countries
              </Link>
              <a
                href="#highlights"
                className="rounded-full border border-slate-700 px-6 py-3 text-sm text-slate-200 hover:border-amber-400 hover:text-white"
              >
                See highlights
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-[2rem] bg-gradient-to-br from-amber-400/20 via-slate-900/60 to-rose-500/20 p-2 shadow-2xl shadow-slate-950/30">
            <div className="relative h-96 overflow-hidden rounded-[1.75rem] bg-slate-950">
              <img
                src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=1200&q=80"
                alt="African sunset"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 to-transparent px-6 py-6 text-slate-100">
                <p className="text-sm uppercase tracking-[0.28em] text-amber-300">Safari & culture</p>
                <h2 className="mt-2 text-3xl font-semibold">The best African journeys start here.</h2>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      <section id="highlights" className="grid gap-6 xl:grid-cols-[1fr_0.9fr]">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="rounded-3xl border border-white/5 bg-slate-900/80 p-8 shadow-2xl shadow-slate-950/40"
        >
          <span className="text-sm uppercase tracking-[0.3em] text-emerald-300">Why travel here</span>
          <h2 className="mt-4 text-3xl font-semibold text-white">Modern African travel with a soulful edge.</h2>
          <p className="mt-4 text-slate-300">
            A site that blends safari thrills, coastal relaxation, historical discovery, and local festival energy into one
            unforgettable guide.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {[
              {
                icon: <FaMapMarkedAlt className="h-6 w-6" />,
                title: 'Interactive maps',
                description: 'Visualize hotspots, safari routes, and cultural sites with beautiful location previews.'
              },
              {
                icon: <FaCameraRetro className="h-6 w-6" />,
                title: 'Photo-first experience',
                description: 'Galleried destinations and cinematic imagery designed for discovery.'
              },
              {
                icon: <FaMountain className="h-6 w-6" />,
                title: 'Nature & adventure',
                description: 'From mountain vistas to beach retreats and rainforest safari escapes.'
              }
            ].map((item) => (
              <div key={item.title} className="rounded-3xl border border-white/5 bg-slate-950/80 p-5">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-400/10 text-amber-300">
                  {item.icon}
                </div>
                <h3 className="mt-4 text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-slate-300">{item.description}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="rounded-3xl border border-white/5 bg-slate-900/80 p-6 shadow-2xl shadow-slate-950/40"
        >
          <h2 className="text-2xl font-semibold text-white">Featured countries</h2>
          <div className="mt-6 grid gap-4">
            {countries.slice(0, 4).map((country) => (
              <div key={country.id} className="grid gap-4 rounded-3xl border border-white/5 bg-slate-950/90 p-4 sm:grid-cols-[120px_1fr]">
                <img src={country.image} alt={country.name} className="h-28 w-full rounded-3xl object-cover sm:h-full" />
                <div>
                  <h3 className="text-lg font-semibold text-white">{country.name}</h3>
                  <p className="mt-1 text-slate-400">{country.attraction}</p>
                  <p className="mt-3 text-sm text-slate-400">{country.description}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      <section className="space-y-6 rounded-3xl border border-white/5 bg-slate-900/80 p-8 shadow-2xl shadow-slate-950/40">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-amber-300">Gallery</p>
            <h2 className="mt-2 text-3xl font-semibold text-white">A curated view of Africa’s most iconic scenes.</h2>
          </div>
          <Link
            to="/countries"
            className="inline-flex items-center justify-center rounded-full bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-emerald-400"
          >
            Browse all destinations
          </Link>
        </div>

        <Swiper slidesPerView={1} loop spaceBetween={18} className="rounded-[2rem] bg-slate-950 p-4 sm:p-6 md:h-[420px]">
          {countries.slice(0, 5).map((country) => (
            <SwiperSlide key={country.id}>
              <div className="relative h-[320px] overflow-hidden rounded-[1.75rem] shadow-2xl shadow-black/30 md:h-[380px]">
                <img src={country.image} alt={country.name} className="h-full w-full object-cover" />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/95 to-transparent px-6 py-6">
                  <p className="text-sm uppercase tracking-[0.28em] text-amber-300">{country.region}</p>
                  <h3 className="mt-2 text-3xl font-semibold text-white">{country.name}</h3>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
        <div className="rounded-3xl border border-white/5 bg-slate-900/80 p-8 shadow-2xl shadow-slate-950/40">
          <h2 className="text-3xl font-semibold text-white">Travel inspiration from every region.</h2>
          <p className="mt-4 text-slate-300">
            Discover historical icons, coastal havens, local foods, and festival culture with an African-first lens.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl border border-white/5 bg-slate-950/90 p-6">
              <p className="font-semibold text-white">Safari parks</p>
              <p className="mt-3 text-slate-400">Curated safari regions for wildlife photography and luxury glamping.</p>
            </div>
            <div className="rounded-3xl border border-white/5 bg-slate-950/90 p-6">
              <p className="font-semibold text-white">Beaches</p>
              <p className="mt-3 text-slate-400">White sand shores, island lagoons, and oceanfront retreats across the continent.</p>
            </div>
            <div className="rounded-3xl border border-white/5 bg-slate-950/90 p-6">
              <p className="font-semibold text-white">Culture</p>
              <p className="mt-3 text-slate-400">Festivals, food markets, and heritage routes for authentic local experiences.</p>
            </div>
            <div className="rounded-3xl border border-white/5 bg-slate-950/90 p-6">
              <p className="font-semibold text-white">Hotels & dining</p>
              <p className="mt-3 text-slate-400">Stylish stays and dining recommendations rooted in regional charm.</p>
            </div>
          </div>
        </div>
        <div className="rounded-3xl border border-white/5 bg-slate-900/80 p-8 shadow-2xl shadow-slate-950/40">
          <h2 className="text-3xl font-semibold text-white">Top-rated experiences</h2>
          <ul className="mt-6 space-y-4">
            {[
              'Sunrise hot air balloon rides over the Maasai Mara',
              'Private sunset safari at Kruger National Park',
              'Historic pyramid tours with Nile cruise options',
              'Beachfront eco-cabins on Zanzibar and the Cape',
              'Street food trails through Marrakech and Accra'
            ].map((item) => (
              <li key={item} className="rounded-3xl border border-white/5 bg-slate-950/90 p-5 text-slate-300">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="rounded-3xl border border-white/5 bg-slate-900/80 p-8 shadow-2xl shadow-slate-950/40">
          <h2 className="text-3xl font-semibold text-white">Ready for a personalized safari plan?</h2>
          <p className="mt-4 text-slate-300">Start with a travel booking inquiry, and we’ll help you design an itinerary that fits your dream Africa experience.</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl border border-white/5 bg-slate-950/90 p-6">
              <p className="font-semibold text-white">Curated hotel picks</p>
              <p className="mt-2 text-slate-400">Local favorites and luxury stays with authentic atmosphere.</p>
            </div>
            <div className="rounded-3xl border border-white/5 bg-slate-950/90 p-6">
              <p className="font-semibold text-white">Cultural festivals</p>
              <p className="mt-2 text-slate-400">Time your visit around the continent’s most vibrant events.</p>
            </div>
          </div>
        </div>
        <div className="overflow-hidden rounded-[2rem] border border-white/5 bg-gradient-to-br from-amber-300/10 via-slate-950/60 to-emerald-500/10 p-6 shadow-2xl shadow-slate-950/30">
          <div className="rounded-[1.75rem] bg-slate-950/90 p-8">
            <h3 className="text-2xl font-semibold text-white">African travel map</h3>
            <p className="mt-3 text-slate-300">A snapshot of iconic destinations from Lagos to Marrakech, Nairobi to Cape Town.</p>
            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-slate-900/90 p-5 text-slate-200">
                <p className="text-xl font-semibold text-amber-300">8</p>
                <p className="mt-2 text-slate-400">Featured destinations</p>
              </div>
              <div className="rounded-3xl bg-slate-900/90 p-5 text-slate-200">
                <p className="text-xl font-semibold text-emerald-300">5</p>
                <p className="mt-2 text-slate-400">Unique safari routes</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
