import { Search, SlidersHorizontal, X } from "lucide-react";
import { useCarStore } from "../../store/carStore";

const types = ["All", "Hatchback", "Sedan", "SUV", "Luxury", "EV"];
const seats = ["All", "5", "7"];
const transmissions = ["All", "Manual", "Automatic"];
const fuels = ["All", "Petrol", "Diesel", "CNG", "Electric"];

export default function CarFilters({ suggestions = [] }) {
  const { filters, setFilters, resetFilters } = useCarStore();

  return (
    <aside className="glass rounded-lg p-4">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-lg font-black"><SlidersHorizontal size={18} /> Filters</h2>
        <button className="text-sm font-bold text-primary" onClick={resetFilters}>Reset</button>
      </div>
      <label className="label">Search</label>
      <div className="relative">
        <Search className="absolute left-3 top-3 text-slate-400" size={18} />
        <input className="input pl-10" value={filters.query} onChange={(event) => setFilters({ query: event.target.value })} placeholder="Search brand or model" list="car-suggestions" />
        {filters.query && <button className="absolute right-3 top-3 text-slate-400" onClick={() => setFilters({ query: "" })}><X size={18} /></button>}
      </div>
      <datalist id="car-suggestions">
        {suggestions.map((item) => <option value={item} key={item} />)}
      </datalist>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
        <Select label="Car Type" value={filters.type} items={types} onChange={(type) => setFilters({ type })} />
        <Select label="Seats" value={filters.seats} items={seats} onChange={(value) => setFilters({ seats: value })} />
        <Select label="Transmission" value={filters.transmission} items={transmissions} onChange={(transmission) => setFilters({ transmission })} />
        <Select label="Fuel Type" value={filters.fuelType} items={fuels} onChange={(fuelType) => setFilters({ fuelType })} />
      </div>
      <label className="label mt-4">Max Price: Rs {Number(filters.priceRange).toLocaleString("en-IN")}</label>
      <input className="w-full accent-primary" type="range" min="1200" max="13000" step="100" value={filters.priceRange} onChange={(event) => setFilters({ priceRange: Number(event.target.value) })} />
      <label className="label mt-4">Minimum Rating</label>
      <input className="input" type="number" min="0" max="5" step="0.1" value={filters.rating} onChange={(event) => setFilters({ rating: Number(event.target.value) })} />
    </aside>
  );
}

function Select({ label, items, value, onChange }) {
  return (
    <div>
      <label className="label">{label}</label>
      <select className="input" value={value} onChange={(event) => onChange(event.target.value)}>
        {items.map((item) => <option key={item}>{item}</option>)}
      </select>
    </div>
  );
}
