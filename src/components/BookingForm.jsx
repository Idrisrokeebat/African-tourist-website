import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'

export default function BookingForm() {
  const { register, handleSubmit, reset } = useForm()

  const onSubmit = (data) => {
    toast.success('Booking request received. Our travel curator will reach out soon!')
    reset()
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 rounded-3xl border border-white/10 bg-slate-950/90 p-6 shadow-lg shadow-slate-950/20">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-2 text-sm text-slate-300">
          Destination
          <input
            {...register('destination')}
            placeholder="Kenya, Morocco, Ghana"
            className="w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-amber-300"
          />
        </label>
        <label className="space-y-2 text-sm text-slate-300">
          Travel Dates
          <input
            {...register('dates')}
            type="text"
            placeholder="June 12 - June 22"
            className="w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-amber-300"
          />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-2 text-sm text-slate-300">
          Travelers
          <input
            {...register('travelers')}
            type="number"
            min="1"
            placeholder="2"
            className="w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-amber-300"
          />
        </label>
        <label className="space-y-2 text-sm text-slate-300">
          Contact Email
          <input
            {...register('email')}
            type="email"
            placeholder="you@example.com"
            className="w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-amber-300"
          />
        </label>
      </div>
      <label className="space-y-2 text-sm text-slate-300">
        Special Requests
        <textarea
          {...register('notes')}
          rows="4"
          placeholder="Tell us what you'd love to experience"
          className="w-full rounded-3xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-amber-300"
        />
      </label>
      <button type="submit" className="inline-flex w-full items-center justify-center rounded-full bg-amber-300 px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-amber-200">
        Send booking request
      </button>
    </form>
  )
}
