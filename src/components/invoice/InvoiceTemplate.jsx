import { prettyDate } from "../../utils/dateUtils";

export default function InvoiceTemplate({ booking }) {
  if (!booking) return null;
  const subtotal = booking.car.pricePerDay * booking.numberOfDays;
  return (
    <div id="invoice-print" className="bg-white p-6 text-slate-950">
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row">
        <div>
          <h1 className="text-3xl font-black text-primary">DriveEase</h1>
          <p className="mt-2 text-sm text-slate-600">Book Your Ride in Minutes</p>
          <p className="mt-4 text-sm text-slate-600">21 Mobility Avenue, Bengaluru<br />GSTIN: 29ABCDE1234F1Z5</p>
        </div>
        <div className="text-left sm:text-right">
          <p className="text-sm font-bold uppercase text-slate-500">Invoice</p>
          <h2 className="text-2xl font-black">{booking.id}</h2>
          <p className="text-sm text-slate-600">{prettyDate(new Date())}</p>
        </div>
      </div>
      <div className="grid gap-6 border-b border-slate-200 py-6 md:grid-cols-2">
        <section>
          <h3 className="font-black">Customer Details</h3>
          <p className="mt-3 text-sm leading-6 text-slate-600">{booking.customer.name}<br />{booking.customer.email}<br />{booking.customer.mobile}</p>
        </section>
        <section>
          <h3 className="font-black">Booking Details</h3>
          <p className="mt-3 text-sm leading-6 text-slate-600">{booking.car.brand} {booking.car.name}<br />{prettyDate(booking.bookingDates.pickupDate)} to {prettyDate(booking.bookingDates.returnDate)}<br />{booking.numberOfDays} rental day(s)</p>
        </section>
      </div>
      <div className="overflow-x-auto py-6">
        <table className="w-full min-w-[560px] text-left text-sm">
          <thead className="bg-slate-100 text-slate-600">
            <tr><th className="p-3">Description</th><th className="p-3">Rate</th><th className="p-3">Days</th><th className="p-3 text-right">Amount</th></tr>
          </thead>
          <tbody>
            <tr className="border-b border-slate-200"><td className="p-3">{booking.car.name} rental</td><td className="p-3">Rs {booking.car.pricePerDay.toLocaleString("en-IN")}</td><td className="p-3">{booking.numberOfDays}</td><td className="p-3 text-right">Rs {subtotal.toLocaleString("en-IN")}</td></tr>
            <tr><td className="p-3" colSpan="3">Discount</td><td className="p-3 text-right">- Rs {booking.discount.toLocaleString("en-IN")}</td></tr>
            <tr><td className="p-3" colSpan="3">GST and taxes</td><td className="p-3 text-right">Rs {booking.taxes.toLocaleString("en-IN")}</td></tr>
            <tr className="text-lg font-black"><td className="p-3" colSpan="3">Final Amount</td><td className="p-3 text-right">Rs {booking.totalAmount.toLocaleString("en-IN")}</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
