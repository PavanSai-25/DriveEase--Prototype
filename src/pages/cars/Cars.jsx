import { useMemo, useState } from "react";
import CarCard from "../../components/car-card/CarCard";
import CarFilters from "../../components/filters/CarFilters";
import CarDetailsModal from "../../components/modals/CarDetailsModal";
import SearchPanel from "../../components/forms/SearchPanel";
import SkeletonCard from "../../components/SkeletonCard";
import StickyBookingBar from "../../components/StickyBookingBar";
import { useCarStore } from "../../store/carStore";

export default function Cars() {
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const { cars, filters, selectedCar, setSelectedCar, compare, recentlyViewed } = useCarStore();
  const pageSize = 6;
  const filteredCars = useMemo(() => {
    let next = cars.filter((car) => {
      const queryMatch = `${car.brand} ${car.name} ${car.type}`.toLowerCase().includes(filters.query.toLowerCase());
      return queryMatch &&
        (filters.type === "All" || car.type === filters.type) &&
        (filters.seats === "All" || String(car.seats) === filters.seats) &&
        (filters.transmission === "All" || car.transmission === filters.transmission) &&
        (filters.fuelType === "All" || car.fuelType === filters.fuelType) &&
        car.pricePerDay <= filters.priceRange &&
        car.rating >= filters.rating;
    });
    if (filters.sort === "price-low") next = next.sort((a, b) => a.pricePerDay - b.pricePerDay);
    if (filters.sort === "price-high") next = next.sort((a, b) => b.pricePerDay - a.pricePerDay);
    if (filters.sort === "rated") next = next.sort((a, b) => b.rating - a.rating);
    if (filters.sort === "popular") next = next.sort((a, b) => b.popular - a.popular);
    return next;
  }, [cars, filters]);
  const totalPages = Math.max(1, Math.ceil(filteredCars.length / pageSize));
  const pagedCars = filteredCars.slice((page - 1) * pageSize, page * pageSize);
  const suggestions = cars.flatMap((car) => [car.name, car.brand]);
  const comparedCars = cars.filter((car) => compare.includes(car.id));
  const viewedCars = cars.filter((car) => recentlyViewed.includes(car.id));

  function changeSort(sort) {
    setLoading(true);
    useCarStore.getState().setFilters({ sort });
    setTimeout(() => setLoading(false), 300);
  }

  return (
    <div className="section py-8">
      <div className="mb-6"><SearchPanel compact /></div>
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div><p className="font-bold text-primary">Choose your ride</p><h1 className="text-3xl font-black">Available Cars</h1></div>
        <select className="input max-w-xs" value={filters.sort} onChange={(event) => changeSort(event.target.value)}>
          <option value="popular">Most Popular</option>
          <option value="price-low">Price Low to High</option>
          <option value="price-high">Price High to Low</option>
          <option value="rated">Best Rated</option>
        </select>
      </div>
      <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
        <CarFilters suggestions={[...new Set(suggestions)]} />
        <div>
          {compare.length > 0 && <ComparePanel cars={comparedCars} />}
          {viewedCars.length > 0 && <p className="mb-4 text-sm font-bold text-slate-500">Recently viewed: {viewedCars.map((car) => car.name).join(", ")}</p>}
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {loading ? Array.from({ length: 6 }).map((_, index) => <SkeletonCard key={index} />) : pagedCars.map((car) => <CarCard key={car.id} car={car} onViewDetails={setSelectedCar} />)}
          </div>
          <div className="mt-8 flex justify-center gap-2">
            {Array.from({ length: totalPages }).map((_, index) => (
              <button className={`h-10 w-10 rounded-lg font-bold ${page === index + 1 ? "bg-primary text-white" : "bg-white dark:bg-slate-900"}`} key={index} onClick={() => setPage(index + 1)}>{index + 1}</button>
            ))}
          </div>
        </div>
      </div>
      <CarDetailsModal car={selectedCar} onClose={() => setSelectedCar(null)} />
      <StickyBookingBar />
    </div>
  );
}

function ComparePanel({ cars }) {
  return (
    <div className="mb-5 overflow-x-auto rounded-lg border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-slate-900">
      <p className="mb-3 font-black">Compare Cars ({cars.length}/3)</p>
      <div className="grid min-w-[520px] grid-cols-3 gap-3">
        {cars.map((car) => <div className="rounded-lg bg-slate-50 p-3 text-sm dark:bg-slate-950" key={car.id}><b>{car.name}</b><br />{car.seats} seats · {car.fuelType}<br />Rs {car.pricePerDay}/day</div>)}
      </div>
    </div>
  );
}
