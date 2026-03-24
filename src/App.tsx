import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import PrayerTimes from "./pages/PrayerTimes";
import Donations from "./pages/Donations";
import Events from "./pages/Events";
import Classes from "./pages/Classes";
import Services from "./pages/Services";
import Contact from "./pages/Contact";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="prayer-times" element={<PrayerTimes />} />
          <Route path="donations" element={<Donations />} />
          <Route path="events" element={<Events />} />
          <Route path="classes" element={<Classes />} />
          <Route path="services" element={<Services />} />
          <Route path="contact" element={<Contact />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
