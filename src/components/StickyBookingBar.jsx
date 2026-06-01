import { Link } from "react-router-dom";
import { useBookingStore } from "../store/bookingStore";

export default function StickyBookingBar() {
  const { selectedCar, numberOfDays, totalAmount } = useBookingStore();
  if (!selectedCar) return null;
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 p-3 shadow-soft backdrop-blur dark:border-white/10 dark:bg-slate-950/95 md:hidden">
      <div className="mx-auto flex max-w-xl items-center justify-between gap-3">
        <div>
          <p className="text-xs font-bold text-slate-500">{selectedCar.name} · {numberOfDays} day(s)</p>
          <p className="font-black">Rs {totalAmount.toLocaleString("en-IN")}</p>
        </div>
        <Link className="btn-primary py-2" to="/checkout">Checkout</Link>
      </div>
    </div>
  );
}
