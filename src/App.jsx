import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Events from "./pages/Events";
import FavoritesPage from "./pages/FavoritesPage";
import Contact from "./pages/Contact";
import CreateEvent from "./pages/CreateEvent";
import AboutPage from "./pages/AboutPage";
import ServiceDetailPage from "./pages/ServiceDetailPage";
import EventDetailPage from "./pages/EventDetailPage";
// Assuming you have these pages, if not, create them
import Login from "./pages/Login"; 
import Signup from "./pages/Signup";
import Services from "./components/Services";

const App = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <div className="flex-1">
        <Routes>
          {/* 👇 Corrected: Use absolute path for consistency */}
          <Route path="/" element={<Navigate to="/home" replace />} /> 
          
          {/* 👇 Corrected: All paths are now absolute */}
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<AboutPage />} /> 
          <Route path="/events" element={<Events />} />
          <Route path="/favorites" element={<FavoritesPage />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/create-event" element={<CreateEvent />} />
          <Route path="/services/:serviceId" element={<ServiceDetailPage />} />
          <Route path="/events/:eventId" element={<EventDetailPage />} />
          <Route path="/services" element={<Services />} />
          
          {/* 👇 Corrected: Added the missing routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        </Routes>
      </div>
    </div>
  );
};

export default App;