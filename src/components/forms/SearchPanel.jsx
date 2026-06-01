import { useNavigate } from "react-router-dom";
import { CalendarDays, Search, Users } from "lucide-react";
import { useBookingStore } from "../../store/bookingStore";
import { useCarStore } from "../../store/carStore";

export default function SearchPanel({ compact = false }) {
  const navigate = useNavigate();
  const { bookingDates, numberOfDays, setBookingDates } = useBookingStore();
  const setFilters = useCarStore((state) => state.setFilters);

  function submit(event) {
    event.preventDefault();
    const seats = event.currentTarget.seats.value;
    setFilters({ seats });
    navigate("/cars");
  }

  return (
    <form onSubmit={submit} className={`glass grid gap-4 rounded-lg p-4 ${compact ? "lg:grid-cols-[1fr_1fr_1fr_auto]" : "md:grid-cols-[1fr_1fr_1fr_auto]"}`}>
      <Field icon={<CalendarDays size={18} />} label="Pickup Date">
        <input className="input" type="date" value={bookingDates.pickupDate} onChange={(event) => setBookingDates({ pickupDate: event.target.value })} />
      </Field>
      <Field icon={<CalendarDays size={18} />} label="Return Date">
        <input className="input" type="date" value={bookingDates.returnDate} onChange={(event) => setBookingDates({ returnDate: event.target.value })} />
      </Field>
      <Field icon={<Users size={18} />} label={`${numberOfDays} Day${numberOfDays > 1 ? "s" : ""} / Seats`}>
        <select className="input" name="seats" defaultValue="All">
          <option>All</option>
          <option>5</option>
          <option>7</option>
        </select>
      </Field>
      <button className="btn-primary self-end"><Search size={18} /> Search</button>
    </form>
  );
}

function Field({ label, icon, children }) {
  return (
    <label>
      <span className="label flex items-center gap-2">{icon} {label}</span>
      {children}
    </label>
  );
}
