import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[65vh] max-w-4xl flex-col items-center justify-center rounded-3xl border border-white/10 bg-slate-900/80 p-10 text-center shadow-2xl shadow-slate-950/40">
      <p className="text-sm uppercase tracking-[0.35em] text-amber-300">404</p>
      <h1 className="mt-6 text-5xl font-semibold text-white">Page Not Found</h1>
      <p className="mt-4 max-w-xl text-slate-300">The destination you were looking for is not on the map. Let’s head back to the explorer.</p>
      <Link to="/" className="mt-8 inline-flex rounded-full bg-amber-300 px-6 py-3 text-sm font-semibold text-slate-950 hover:bg-amber-200">
        Return home
      </Link>
    </div>
  )
}
