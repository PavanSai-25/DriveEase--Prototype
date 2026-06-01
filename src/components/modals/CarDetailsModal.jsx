import { Bluetooth, CalendarCheck, Fuel, MapPinned, Snowflake, Users, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { calculateTotals } from "../../utils/calculateDiscount";
import { useBookingStore } from "../../store/bookingStore";

export default function CarDetailsModal({ car, onClose }) {
  const navigate = useNavigate();
  const { numberOfDays, setSelectedCar } = useBookingStore();
  if (!car) return null;
  const totals = calculateTotals({ days: numberOfDays, pricePerDay: car.pricePerDay });
  const specs = [
    ["Seats", car.seats, Users],
    ["Fuel", car.fuelType, Fuel],
    ["Transmission", car.transmission, CalendarCheck],
    ["Mileage", car.mileage, MapPinned],
    ["AC", car.ac ? "Yes" : "No", Snowflake],
    ["Bluetooth", car.bluetooth ? "Yes" : "No", Bluetooth],
    ["GPS", car.gps ? "Yes" : "No", MapPinned],
  ];

  function book() {
    if (!car.available) {
      toast.error("This car is unavailable");
      return;
    }
    setSelectedCar(car);
    onClose();
    navigate("/checkout");
  }

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/60 p-4 backdrop-blur-sm">
      <div className="max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-lg bg-white shadow-soft dark:bg-slate-950">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white/90 p-4 backdrop-blur dark:border-white/10 dark:bg-slate-950/90">
          <div>
            <p className="text-sm font-bold text-primary">{car.brand}</p>
            <h2 className="text-2xl font-black">{car.name}</h2>
          </div>
          <button className="btn-ghost h-10 w-10 p-0" onClick={onClose} aria-label="Close"><X size={18} /></button>
        </div>
        <div className="grid gap-6 p-4 lg:grid-cols-[1.3fr_0.7fr]">
          <div>
            <img src={car.images[0]} alt={car.name} className="h-80 w-full rounded-lg object-cover" />
            <p className="mt-5 leading-7 text-slate-600 dark:text-slate-300">{car.description}</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {specs.map(([label, value, Icon]) => (
                <div className="rounded-lg border border-slate-200 p-4 dark:border-white/10" key={label}>
                  <Icon className="mb-2 text-primary" size={20} />
                  <p className="text-xs font-bold uppercase text-slate-500">{label}</p>
                  <p className="font-black">{value}</p>
                </div>
              ))}
            </div>
          </div>
          <aside className="h-fit rounded-lg border border-slate-200 p-5 dark:border-white/10">
            <h3 className="text-xl font-black">Pricing</h3>
            <div className="mt-4 space-y-3 text-sm">
              <Row label="Price per day" value={`Rs ${car.pricePerDay.toLocaleString("en-IN")}`} />
              <Row label="Rental days" value={numberOfDays} />
              <Row label={`Discount (${totals.discountRate}%)`} value={`- Rs ${totals.discount.toLocaleString("en-IN")}`} />
              <Row label="Taxes" value={`Rs ${totals.taxes.toLocaleString("en-IN")}`} />
              <div className="border-t border-slate-200 pt-3 dark:border-white/10">
                <Row label="Total" value={`Rs ${totals.total.toLocaleString("en-IN")}`} strong />
              </div>
            </div>
            <button className="btn-primary mt-5 w-full" onClick={book}>Book This Car</button>
          </aside>
        </div>
      </div>
    </div>
  );
}

function Row({ label, value, strong }) {
  return <div className={`flex items-center justify-between ${strong ? "text-lg font-black" : "text-slate-600 dark:text-slate-300"}`}><span>{label}</span><span>{value}</span></div>;
}
