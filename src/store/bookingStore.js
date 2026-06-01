import { create } from "zustand";
import { persist } from "zustand/middleware";
import { calculateTotals } from "../utils/calculateDiscount";
import { getRentalDays } from "../utils/dateUtils";

const today = new Date().toISOString().slice(0, 10);
const tomorrow = new Date(Date.now() + 86400000).toISOString().slice(0, 10);

export const useBookingStore = create(
  persist(
    (set, get) => ({
      selectedCar: null,
      bookingDates: { pickupDate: today, returnDate: tomorrow },
      numberOfDays: 1,
      customer: { name: "", mobile: "", email: "" },
      paymentMethod: "UPI",
      discount: 0,
      taxes: 0,
      totalAmount: 0,
      booking: null,
      setSelectedCar: (car) => {
        const days = get().numberOfDays;
        const totals = calculateTotals({ days, pricePerDay: car?.pricePerDay });
        set({ selectedCar: car, discount: totals.discount, taxes: totals.taxes, totalAmount: totals.total });
      },
      setBookingDates: (dates) => {
        const bookingDates = { ...get().bookingDates, ...dates };
        const numberOfDays = getRentalDays(bookingDates.pickupDate, bookingDates.returnDate);
        const totals = calculateTotals({ days: numberOfDays, pricePerDay: get().selectedCar?.pricePerDay });
        set({ bookingDates, numberOfDays, discount: totals.discount, taxes: totals.taxes, totalAmount: totals.total });
      },
      setCustomer: (customer) => set({ customer }),
      setPaymentMethod: (paymentMethod) => set({ paymentMethod }),
      confirmBooking: () => {
        const state = get();
        const booking = {
          id: `DE${Date.now().toString().slice(-7)}`,
          car: state.selectedCar,
          customer: state.customer,
          bookingDates: state.bookingDates,
          numberOfDays: state.numberOfDays,
          discount: state.discount,
          taxes: state.taxes,
          totalAmount: state.totalAmount,
          paymentMethod: state.paymentMethod,
        };
        set({ booking });
        return booking;
      },
    }),
    { name: "driveease-booking" },
  ),
);
