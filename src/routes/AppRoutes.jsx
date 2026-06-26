import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Home from '../pages/Home'
import Countries from '../pages/Countries'
import DestinationDetail from '../pages/DestinationDetail'
import FestivalCalendar from '../pages/FestivalCalendar'
import CurrencyConverter from '../pages/CurrencyConverter'
import About from '../pages/About'
import Contact from '../pages/Contact'
import NotFound from '../pages/NotFound'

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-950 text-slate-100 dark:bg-slate-50 dark:text-slate-950">
        <Navbar />
        <main className="px-4 py-6 md:px-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/countries" element={<Countries />} />
            <Route path="/countries/:countryId" element={<DestinationDetail />} />
            <Route path="/festivals" element={<FestivalCalendar />} />
            <Route path="/currency" element={<CurrencyConverter />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}
