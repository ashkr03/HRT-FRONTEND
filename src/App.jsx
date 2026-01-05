import { BrowserRouter, Routes, Route} from "react-router-dom";
import Master from "./master.jsx";
import About from "./about.jsx";
import Services from "./services.jsx";
import Home from "./home.jsx";
import Gallery from "./gallery.jsx";
import Contact from "./contact.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Master />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="services" element={<Services />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="contact" element={<Contact />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
export default App;  