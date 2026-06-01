import { Link, useParams } from "react-router-dom";
import { Download, Send } from "lucide-react";
import InvoiceTemplate from "../../components/invoice/InvoiceTemplate";
import { useBookingStore } from "../../store/bookingStore";
import { createWhatsAppMessage, downloadInvoicePdf } from "../../utils/invoiceGenerator";

export default function Invoice() {
  const { id } = useParams();
  const booking = useBookingStore((state) => state.booking);
  if (!booking || booking.id !== id) return <div className="section py-16 text-center"><h1 className="text-3xl font-black">Invoice not found</h1><Link className="btn-primary mt-5" to="/cars">Create Booking</Link></div>;
  return (
    <div className="section py-8">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div><p className="font-bold text-primary">Professional Invoice</p><h1 className="text-3xl font-black">{booking.id}</h1></div>
        <div className="flex gap-3">
          <button className="btn-primary" onClick={() => downloadInvoicePdf("invoice-print", `${booking.id}.pdf`)}><Download size={18} /> Download PDF</button>
          <a className="btn-ghost" href={`https://wa.me/?text=${createWhatsAppMessage(booking)}`} target="_blank" rel="noreferrer"><Send size={18} /> WhatsApp</a>
        </div>
      </div>
      <div className="overflow-hidden rounded-lg border border-slate-200 shadow-soft dark:border-white/10"><InvoiceTemplate booking={booking} /></div>
    </div>
  );
}
