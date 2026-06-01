import { Link, useNavigate } from "react-router-dom";
import { CheckCircle2, Download, Home, Send } from "lucide-react";
import { motion } from "framer-motion";
import Stepper from "../../components/Stepper";
import { useBookingStore } from "../../store/bookingStore";
import { createWhatsAppMessage, downloadInvoicePdf } from "../../utils/invoiceGenerator";
import InvoiceTemplate from "../../components/invoice/InvoiceTemplate";

export default function BookingSuccess() {
  const navigate = useNavigate();
  const booking = useBookingStore((state) => state.booking);
  if (!booking) return <div className="section py-16 text-center"><h1 className="text-3xl font-black">No confirmed booking found</h1><button className="btn-primary mt-5" onClick={() => navigate("/cars")}>Book a Car</button></div>;
  const whatsAppUrl = `https://wa.me/?text=${createWhatsAppMessage(booking)}`;

  return (
    <div className="section py-8">
      <Stepper active={3} />
      <div className="mx-auto mt-10 max-w-3xl text-center">
        <motion.div initial={{ scale: 0.7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="mx-auto grid h-24 w-24 place-items-center rounded-full bg-emerald-100 text-emerald-600">
          <CheckCircle2 size={52} />
        </motion.div>
        <h1 className="mt-6 text-4xl font-black">Booking Confirmed</h1>
        <p className="mt-3 text-slate-600 dark:text-slate-300">Booking ID {booking.id} for {booking.customer.name}</p>
        <div className="glass mt-8 rounded-lg p-5 text-left">
          <div className="grid gap-3 sm:grid-cols-2">
            <Row label="Car" value={booking.car.name} />
            <Row label="Duration" value={`${booking.numberOfDays} day(s)`} />
            <Row label="Total" value={`Rs ${booking.totalAmount.toLocaleString("en-IN")}`} />
            <Row label="Payment" value={booking.paymentMethod} />
          </div>
        </div>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button className="btn-primary" onClick={() => downloadInvoicePdf("invoice-print", `${booking.id}.pdf`)}><Download size={18} /> Download Invoice</button>
          <a className="btn-ghost" href={whatsAppUrl} target="_blank" rel="noreferrer"><Send size={18} /> Send to WhatsApp</a>
          <Link className="btn-ghost" to="/"><Home size={18} /> Go Home</Link>
          <Link className="btn-ghost" to={`/invoice/${booking.id}`}>View Invoice</Link>
        </div>
      </div>
      <div className="absolute -left-[9999px] top-0"><InvoiceTemplate booking={booking} /></div>
    </div>
  );
}

function Row({ label, value }) {
  return <div><p className="text-xs font-bold uppercase text-slate-500">{label}</p><p className="font-black">{value}</p></div>;
}
