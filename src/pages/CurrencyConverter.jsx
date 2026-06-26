import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'

const rates = {
  NGN: 1,
  KES: 0.23,
  EGP: 0.043,
  ZAR: 0.038,
  GHS: 0.023,
  USD: 0.0022,
  EUR: 0.0020
}

export default function CurrencyConverter() {
  const [amount, setAmount] = useState(1000)
  const [from, setFrom] = useState('NGN')
  const [to, setTo] = useState('USD')

  const converted = useMemo(() => {
    const fromRate = rates[from] || 1
    const toRate = rates[to] || 1
    return ((amount * toRate) / fromRate).toFixed(2)
  }, [amount, from, to])

  return (
    <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="space-y-8">
      <section className="rounded-3xl border border-white/10 bg-slate-900/80 p-8 shadow-2xl shadow-slate-950/40">
        <h1 className="text-4xl font-semibold text-white">Currency converter</h1>
        <p className="mt-4 max-w-3xl text-slate-300">
          Convert between African currencies and common travel currencies to plan your budget with confidence.
        </p>
      </section>

      <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="rounded-3xl border border-white/10 bg-slate-950/90 p-8 shadow-2xl shadow-slate-950/40">
          <label className="block text-sm text-slate-300">
            Amount
            <input
              type="number"
              value={amount}
              onChange={(event) => setAmount(Number(event.target.value))}
              className="mt-3 w-full rounded-3xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-slate-100 outline-none focus:border-amber-300"
            />
          </label>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <label className="block text-sm text-slate-300">
              From
              <select
                value={from}
                onChange={(event) => setFrom(event.target.value)}
                className="mt-3 w-full rounded-3xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-slate-100 outline-none focus:border-amber-300"
              >
                {Object.keys(rates).map((currency) => (
                  <option key={currency} value={currency}>
                    {currency}
                  </option>
                ))}
              </select>
            </label>
            <label className="block text-sm text-slate-300">
              To
              <select
                value={to}
                onChange={(event) => setTo(event.target.value)}
                className="mt-3 w-full rounded-3xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-slate-100 outline-none focus:border-amber-300"
              >
                {Object.keys(rates).map((currency) => (
                  <option key={currency} value={currency}>
                    {currency}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-slate-950/90 p-8 shadow-2xl shadow-slate-950/40">
          <div className="rounded-3xl bg-slate-900/80 p-6 text-center">
            <p className="text-sm uppercase tracking-[0.28em] text-amber-300">Conversion result</p>
            <p className="mt-4 text-5xl font-semibold text-white">{converted}</p>
            <p className="mt-2 text-slate-300">
              {amount.toLocaleString()} {from} = {converted.toLocaleString()} {to}
            </p>
          </div>

          <div className="mt-8 space-y-4">
            <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-5">
              <p className="text-sm text-slate-400">NGN base value</p>
              <p className="mt-2 text-lg font-semibold text-white">1 NGN = 0.0022 USD</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-5">
              <p className="text-sm text-slate-400">Quick facts</p>
              <p className="mt-2 text-slate-300">Rates are illustrative. Use local exchange services or bank data for exact travel budgeting.</p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
