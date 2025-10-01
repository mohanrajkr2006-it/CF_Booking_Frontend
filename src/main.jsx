import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import TicketBookingPage from "./pages/TicketBookingPage";
import BookingPage from "./pages/BookingPage";
import LanguagePage from "./pages/LanguagePage";
import TheatrePage from "./pages/TheatrePage";
import ShowTimingPage from "./pages/ShowTimingPage";
import SeatSelectionPage from "./pages/SeatSelectionPage";
import BookingConfirmationPage from "./pages/BookingConfirmationPage";
import "bootstrap/dist/css/bootstrap.min.css";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Routes>
  <Route path="/" element={<TicketBookingPage />} />
  <Route path="/booking/:movieId" element={<BookingPage />} />
  <Route path="/language/:movieId" element={<LanguagePage />} />
  <Route path="/theatres/:movieId" element={<TheatrePage />} />
  <Route path="/showtiming/:movieId/:theatreName" element={<ShowTimingPage />} />
  <Route path="/seatselection/:movieId/:theatreName/:timing" element={<SeatSelectionPage />} />
  <Route path="/bookingconfirmation" element={<BookingConfirmationPage />} />
</Routes>

  </BrowserRouter>
);
