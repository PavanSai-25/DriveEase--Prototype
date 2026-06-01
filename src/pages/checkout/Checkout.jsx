import { useNavigate } from "react-router-dom";
import { CreditCard, Landmark, Smartphone } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import Stepper from "../../components/Stepper";
import { useBookingStore } from "../../store/bookingStore";
import { prettyDate } from "../../utils/dateUtils";

const schema = z.object({
  name: z.string().min(2, "Name is required"),
  mobile: z.string().regex(/^[0-9]{10}$/, "Enter a 10 digit mobile number"),
  email: z.string().email("Enter a valid email"),
});

const methods = [
  ["UPI", Smartphone],
  ["Credit Card", CreditCard],
  ["Debit Card", CreditCard],
  ["Net Banking", Landmark],
];

export default function Checkout() {
  const navigate = useNavigate();
  const { selectedCar, bookingDates, numberOfDays, discount, taxes, totalAmount, paymentMethod, setPaymentMethod, setCustomer, confirmBooking } = useBookingStore();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(schema) });

  if (!selectedCar) {
    return (
      <div className="section py-16 text-center">
        <h1 className="text-3xl font-black">No car selected</h1>
        <button className="btn-primary mt-5" onClick={() => navigate("/cars")}>Browse Cars</button>
      </div>
    );
  }

  async function onSubmit(values) {
    setCustomer(values);
    await new Promise((resolve) => setTimeout(resolve, 700));
    const booking = confirmBooking();
    toast.success("Mock payment successful");
    navigate("/booking-success", { state: { bookingId: booking.id } });
  }

  const subtotal = selectedCar.pricePerDay * numberOfDays;
  return (
    <div className="section py-8">
      <Stepper active={2} />
      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px]">
        <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
          <section className="glass rounded-lg p-5">
            <h1 className="text-2xl font-black">Customer Details</h1>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <Input label="Name" name="name" register={register} error={errors.name?.message} />
              <Input label="Mobile" name="mobile" register={register} error={errors.mobile?.message} />
              <div className="sm:col-span-2"><Input label="Email" name="email" register={register} error={errors.email?.message} /></div>
            </div>
          </section>
          <section className="glass rounded-lg p-5">
            <h2 className="text-2xl font-black">Payment Method</h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {methods.map(([method, Icon]) => (
                <button type="button" key={method} onClick={() => setPaymentMethod(method)} className={`rounded-lg border p-4 text-left font-bold transition ${paymentMethod === method ? "border-primary bg-blue-50 text-primary dark:bg-blue-950/50" : "border-slate-200 dark:border-white/10"}`}>
                  <Icon className="mb-3" size={22} /> {method}
                </button>
              ))}
            </div>
          </section>
          <button className="btn-primary w-full" disabled={isSubmitting}>{isSubmitting ? "Processing..." : "Confirm Booking"}</button>
        </form>
        <aside className="glass h-fit rounded-lg p-5">
          <h2 className="text-2xl font-black">Booking Summary</h2>
          <img src={selectedCar.images[0]} alt={selectedCar.name} className="mt-4 h-44 w-full rounded-lg object-cover" />
          <div className="mt-4 space-y-3 text-sm">
            <Row label="Car" value={selectedCar.name} />
            <Row label="Pickup" value={prettyDate(bookingDates.pickupDate)} />
            <Row label="Return" value={prettyDate(bookingDates.returnDate)} />
            <Row label="Days" value={numberOfDays} />
            <Row label="Price per day" value={`Rs ${selectedCar.pricePerDay.toLocaleString("en-IN")}`} />
            <Row label="Subtotal" value={`Rs ${subtotal.toLocaleString("en-IN")}`} />
            <Row label="Discount" value={`- Rs ${discount.toLocaleString("en-IN")}`} />
            <Row label="Taxes" value={`Rs ${taxes.toLocaleString("en-IN")}`} />
            <div className="border-t border-slate-200 pt-3 dark:border-white/10"><Row strong label="Total" value={`Rs ${totalAmount.toLocaleString("en-IN")}`} /></div>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Input({ label, name, register, error }) {
  return <label className="block"><span className="label">{label}</span><input className="input" {...register(name)} />{error && <span className="mt-1 block text-sm font-semibold text-rose-600">{error}</span>}</label>;
}

function Row({ label, value, strong }) {
  return <div className={`flex justify-between gap-4 ${strong ? "text-lg font-black" : "text-slate-600 dark:text-slate-300"}`}><span>{label}</span><span className="text-right">{value}</span></div>;
}
