import { Gauge, Heart, Star, Users, GitCompare, Zap } from "lucide-react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { useBookingStore } from "../../store/bookingStore";
import { useCarStore } from "../../store/carStore";

export default function CarCard({ car, onViewDetails }) {
  const navigate = useNavigate();
  const { wishlist, compare, toggleWishlist, toggleCompare } = useCarStore();
  const setBookingCar = useBookingStore((state) => state.setSelectedCar);
  const isFavorite = wishlist.includes(car.id);
  const isCompared = compare.includes(car.id);

  function bookNow() {
    if (!car.available) {
      toast.error("This car is currently unavailable");
      return;
    }
    setBookingCar(car);
    toast.success(`${car.name} selected`);
    navigate("/checkout");
  }

  function compareCar() {
    if (!isCompared && compare.length >= 3) {
      toast("Compare is limited to 3 cars");
      return;
    }
    toggleCompare(car.id);
  }

  return (
    <article className="glass group overflow-hidden rounded-lg transition hover:-translate-y-1">
      <div className="relative h-48 overflow-hidden">
        <img src={car.images[0]} alt={car.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        <div className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-slate-800">{car.type}</div>
        <button className={`absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-white/90 ${isFavorite ? "text-rose-500" : "text-slate-600"}`} onClick={() => toggleWishlist(car.id)} aria-label="Save favorite">
          <Heart size={18} fill={isFavorite ? "currentColor" : "none"} />
        </button>
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-primary">{car.brand}</p>
            <h3 className="mt-1 text-lg font-black text-slate-950 dark:text-white">{car.name}</h3>
          </div>
          <span className="flex items-center gap-1 rounded-full bg-amber-50 px-2 py-1 text-xs font-bold text-amber-700">
            <Star size={14} fill="currentColor" /> {car.rating}
          </span>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
          <span className="flex items-center gap-1"><Users size={14} /> {car.seats}</span>
          <span className="flex items-center gap-1"><Gauge size={14} /> {car.transmission}</span>
          <span className="flex items-center gap-1"><Zap size={14} /> {car.fuelType}</span>
        </div>
        <div className="mt-5 flex items-end justify-between">
          <div>
            <p className="text-xs text-slate-500">Per day</p>
            <p className="text-2xl font-black text-slate-950 dark:text-white">Rs {car.pricePerDay.toLocaleString("en-IN")}</p>
          </div>
          <span className={`rounded-full px-3 py-1 text-xs font-bold ${car.available ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"}`}>{car.available ? "Available" : "Booked"}</span>
        </div>
        <div className="mt-5 grid grid-cols-[1fr_1fr_auto] gap-2">
          <button className="btn-ghost px-3 py-2" onClick={() => onViewDetails(car)}>Details</button>
          <button className="btn-primary px-3 py-2" onClick={bookNow}>Book</button>
          <button className={`btn-ghost px-3 py-2 ${isCompared ? "border-primary text-primary" : ""}`} onClick={compareCar} aria-label="Compare car"><GitCompare size={16} /></button>
        </div>
      </div>
    </article>
  );
}
