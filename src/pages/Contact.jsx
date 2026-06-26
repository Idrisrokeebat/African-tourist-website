import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import { motion } from 'framer-motion'

export default function Contact() {
  const { register, handleSubmit, reset } = useForm()

  const onSubmit = () => {
    toast.success('Message sent successfully! We will respond within 24 hours.')
    reset()
  }

  return (
    <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="space-y-8">
      <section className="rounded-3xl border border-white/10 bg-slate-900/80 p-8 shadow-2xl shadow-slate-950/40">
        <h1 className="text-4xl font-semibold text-white">Contact us</h1>
        <p className="mt-4 max-w-3xl text-slate-300">
          Ready to plan your African adventure? Send a message and our travel curators will help you craft a tailored experience.
        </p>
      </section>

      <div className="grid gap-8 lg:grid-cols-[0.95fr_0.85fr]">
        <div className="rounded-3xl border border-white/10 bg-slate-950/90 p-8 shadow-2xl shadow-slate-950/40">
          <h2 className="text-2xl font-semibold text-white">Get in touch</h2>
          <p className="mt-4 text-slate-300">Prefer email, phone, or social? We’re here for your travel questions.</p>
          <div className="mt-8 space-y-5 text-slate-300">
            <div>
              <p className="font-semibold text-white">Email</p>
              <p>hello@africanexplorer.com</p>
            </div>
            <div>
              <p className="font-semibold text-white">Phone</p>
              <p>+234 814 346 8622</p>
              <p>+234 801 234 5678</p>
            </div>
            <div>
              <p className="font-semibold text-white">Social</p>
              <p>Instagram • Twitter • Facebook</p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 rounded-3xl border border-white/10 bg-slate-900/80 p-8 shadow-2xl shadow-slate-950/40">
          <label className="space-y-2 text-sm text-slate-300">
            Full name
            <input
              {...register('name')}
              required
              placeholder="Your name"
              className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-slate-100 outline-none focus:border-amber-300"
            />
          </label>
          <label className="space-y-2 text-sm text-slate-300">
            Email address
            <input
              {...register('email')}
              type="email"
              required
              placeholder="you@example.com"
              className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-slate-100 outline-none focus:border-amber-300"
            />
          </label>
          <label className="space-y-2 text-sm text-slate-300">
            Message
            <textarea
              {...register('message')}
              required
              rows="5"
              placeholder="Tell us about your travel vision"
              className="w-full rounded-3xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-slate-100 outline-none focus:border-amber-300"
            />
          </label>
          <button type="submit" className="inline-flex w-full items-center justify-center rounded-full bg-amber-300 px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-amber-200">
            Send message
          </button>
        </form>
      </div>
    </motion.div>
  )
}
