import { differenceInCalendarDays, format } from "date-fns";

export function getRentalDays(pickupDate, returnDate) {
  if (!pickupDate || !returnDate) return 1;
  return Math.max(1, differenceInCalendarDays(new Date(returnDate), new Date(pickupDate)));
}

export function prettyDate(date) {
  if (!date) return "Not selected";
  return format(new Date(date), "dd MMM yyyy");
}
