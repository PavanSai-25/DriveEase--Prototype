import html2canvas from "html2canvas";
import jsPDF from "jspdf";

export async function downloadInvoicePdf(elementId, fileName = "driveease-invoice.pdf") {
  const node = document.getElementById(elementId);
  if (!node) return;
  const canvas = await html2canvas(node, { scale: 2, backgroundColor: "#ffffff" });
  const imgData = canvas.toDataURL("image/png");
  const pdf = new jsPDF("p", "mm", "a4");
  const width = pdf.internal.pageSize.getWidth();
  const height = (canvas.height * width) / canvas.width;
  pdf.addImage(imgData, "PNG", 0, 0, width, height);
  pdf.save(fileName);
}

export function createWhatsAppMessage(booking) {
  return encodeURIComponent(`Hello ${booking.customer.name},

Your booking has been confirmed.

Booking ID: ${booking.id}
Car: ${booking.car.name}
Rental Period: ${booking.numberOfDays} Days
Total Amount: Rs ${booking.totalAmount}

Thank you for choosing DriveEase.`);
}
