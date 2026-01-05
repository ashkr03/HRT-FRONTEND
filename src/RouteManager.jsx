import { BrowserRouter, Routes, Route } from "react-router-dom";
import Master from "./master.jsx";
import Booking from "./booking.jsx";
import Services from "./services.jsx";
import Home from "./home.jsx";
import About from "./about.jsx";
import Contact from "./contact.jsx";
import Bookbus from "./bookbus.jsx";
import Booktaxi from "./booktaxi.jsx";
import Booktrain from "./booktrain.jsx";
import Bookflight from "./bookflight.jsx";
import Bookhotel from "./bookhotel.jsx";

function RouteManager() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Master />}>
          <Route index element={<Home />} />
          <Route path="booking" element={<Booking />} />
          <Route path="services" element={<Services />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="bookbus" element={<Bookbus />} />
          <Route path="booktaxi" element={<Booktaxi />} />
          <Route path="booktrain" element={<Booktrain />} />
          <Route path="bookflight" element={<Bookflight />} />
          <Route path="bookhotel" element={<Bookhotel />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
export default RouteManager;  