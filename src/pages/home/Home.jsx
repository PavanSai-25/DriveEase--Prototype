import { Link } from "react-router-dom";
import { ArrowRight, BadgeCheck, Clock, ShieldCheck, Sparkles, Star } from "lucide-react";
import SearchPanel from "../../components/forms/SearchPanel";
import CarCard from "../../components/car-card/CarCard";
import CarDetailsModal from "../../components/modals/CarDetailsModal";
import { useCarStore } from "../../store/carStore";

const quickFilters = ["Hatchback", "Sedan", "SUV", "Luxury", "EV"];
const benefits = [
  ["Verified cars", "Every vehicle is inspected before it reaches your itinerary.", ShieldCheck],
  ["Transparent pricing", "Discounts, taxes, and totals are visible before checkout.", BadgeCheck],
  ["Fast bookings", "Search, select, pay, and receive an invoice in a few clicks.", Clock],
];

export default function Home() {
  const { cars, selectedCar, setFilters, setSelectedCar } = useCarStore();
  const featured = cars.filter((car) => car.available).sort((a, b) => b.rating - a.rating).slice(0, 3);
  return (
    <>
      <section className="relative overflow-hidden bg-[linear-gradient(120deg,#eef6ff_0%,#f8fafc_50%,#eafaf8_100%)] py-12 dark:bg-[linear-gradient(120deg,#0f172a_0%,#111827_55%,#062d2a_100%)] md:py-20">
        <div className="section grid items-center gap-10 lg:grid-cols-[1fr_0.85fr]">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-2 text-sm font-bold text-primary shadow-sm dark:bg-white/10">
              <Sparkles size={16} /> Premium rentals across every category
            </div>
            <h1 className="max-w-3xl text-4xl font-black leading-tight text-secondary dark:text-white sm:text-5xl lg:text-6xl">DriveEase</h1>
            <p className="mt-4 text-xl font-semibold text-slate-700 dark:text-slate-200">Book Your Ride in Minutes</p>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-300">Choose from city hatchbacks, executive sedans, family SUVs, luxury cars, and EVs with instant confirmation and professional invoices.</p>
            <div className="mt-8"><SearchPanel /></div>
          </div>
          <div className="relative min-h-[420px]">
            <img className="absolute inset-0 h-full w-full rounded-lg object-cover shadow-soft" src="https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=80" alt="Premium rental car" />
            <div className="absolute bottom-4 left-4 right-4 rounded-lg bg-white/88 p-4 shadow-soft backdrop-blur dark:bg-slate-950/80">
              <p className="text-sm font-bold text-slate-500">Most booked this week</p>
              <p className="text-2xl font-black">Hyundai Creta · Rs 2,500/day</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section py-10">
        <div className="flex flex-wrap gap-3">
          {quickFilters.map((filter) => (
            <Link key={filter} to="/cars" onClick={() => setFilters({ type: filter })} className="rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-bold transition hover:border-primary hover:text-primary dark:border-white/10 dark:bg-slate-900">{filter}</Link>
          ))}
        </div>
      </section>

      <section className="section py-10">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div><p className="font-bold text-primary">Featured Cars</p><h2 className="text-3xl font-black">Ready for your next trip</h2></div>
          <Link className="btn-ghost" to="/cars">View all <ArrowRight size={16} /></Link>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {featured.map((car) => <CarCard key={car.id} car={car} onViewDetails={setSelectedCar} />)}
        </div>
      </section>

      <section className="bg-white py-14 dark:bg-slate-900">
        <div className="section grid gap-5 md:grid-cols-3">
          {benefits.map(([title, text, Icon]) => (
            <div className="rounded-lg border border-slate-200 p-6 dark:border-white/10" key={title}>
              <Icon className="text-primary" size={28} />
              <h3 className="mt-4 text-xl font-black">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section grid gap-8 py-14 lg:grid-cols-2">
        <div>
          <p className="font-bold text-primary">Testimonials</p>
          <h2 className="mt-2 text-3xl font-black">Trusted by business and weekend travelers</h2>
          <div className="mt-6 grid gap-4">
            {["A polished checkout flow and the invoice was ready instantly.", "The car comparison helped me pick the right SUV for a family trip."].map((text) => (
              <div className="glass rounded-lg p-5" key={text}><div className="flex text-amber-500">{Array.from({ length: 5 }).map((_, i) => <Star key={i} size={16} fill="currentColor" />)}</div><p className="mt-3 text-slate-600 dark:text-slate-300">{text}</p></div>
            ))}
          </div>
        </div>
        <div>
          <p className="font-bold text-primary">FAQ</p>
          <div className="mt-4 space-y-3">
            {["Can I cancel a booking?", "Are EV charging details included?", "Is payment real?"].map((question, index) => (
              <details className="glass rounded-lg p-5" key={question} open={index === 0}>
                <summary className="cursor-pointer font-bold">{question}</summary>
                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">This frontend uses mocked data and is structured for a future backend integration.</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <CarDetailsModal car={selectedCar} onClose={() => setSelectedCar(null)} />
    </>
  );
}
