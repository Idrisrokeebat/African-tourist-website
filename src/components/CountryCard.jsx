import { Link } from 'react-router-dom'

export default function CountryCard({ country }) {
  return (
    <div className="group overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900/80 shadow-2xl shadow-slate-950/40 transition hover:-translate-y-1 hover:border-amber-300/30">
      <div className="relative h-72 overflow-hidden bg-slate-950">
        <img src={country.image} alt={country.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 to-transparent p-5">
          <p className="text-sm uppercase tracking-[0.28em] text-amber-300">{country.region}</p>
          <h3 className="mt-2 text-2xl font-semibold text-white">{country.name}</h3>
        </div>
      </div>

      <div className="space-y-4 p-6">
        <div>
          <p className="text-lg font-semibold text-white">{country.attraction}</p>
          <p className="mt-2 text-sm text-slate-400">{country.description}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {country.highlights.slice(0, 3).map((item) => (
            <span key={item} className="rounded-full bg-white/5 px-3 py-1 text-xs text-slate-300">
              {item}
            </span>
          ))}
        </div>
        <Link
          to={`/countries/${country.id}`}
          className="inline-flex items-center justify-center rounded-full bg-amber-300 px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-amber-200"
        >
          View details
        </Link>
      </div>
    </div>
  )
}
