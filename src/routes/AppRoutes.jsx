import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "../components/Layout";
import Home from "../pages/home/Home";
import Cars from "../pages/cars/Cars";
import Checkout from "../pages/checkout/Checkout";
import BookingSuccess from "../pages/success/BookingSuccess";
import Invoice from "../pages/invoice/Invoice";
import Login from "../pages/login/Login";
import Register from "../pages/register/Register";
import NotFound from "../pages/errors/NotFound";
import ServerError from "../pages/errors/ServerError";

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/cars" element={<Cars />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/booking-success" element={<BookingSuccess />} />
        <Route path="/invoice/:id" element={<Invoice />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/500" element={<ServerError />} />
        <Route path="/home" element={<Navigate to="/" replace />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
