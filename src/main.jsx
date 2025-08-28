import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Events from "./pages/Events";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import FavoritesPage from "./pages/FavoritesPage";
import Home from "./pages/Home";
import Contact from "./pages/Contact";
import CreateEvent from "./pages/CreateEvent";
import AboutPage from "./pages/AboutPage";
import Navbar from "./components/Navbar";
import ServiceDetailPage from "./pages/ServiceDetailPage";
import { FavoritesProvider } from "./context/FavoritesContext";
import EventDetailPage from "./pages/EventDetailPage";
import "./index.css";
import Services from "./components/Services";

// ✅ Route protection for logged-in users
const PrivateRoute = ({ children }) => {
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
  return isLoggedIn ? children : <Navigate to="/login" />;
};

const App = () => {
  return (
    <FavoritesProvider>
      <BrowserRouter>
        <Navbar /> {/* ✅ Always visible */}
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutPage />} /> 
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/services/:serviceId" element={<ServiceDetailPage />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />

          {/* Protected Routes */}
          <Route
            path="/events/:eventId"
            element={
              <PrivateRoute>
                <EventDetailPage />
              </PrivateRoute>
            }
          />
          <Route
            path="/events"
            element={
              <PrivateRoute>
                <Events />
              </PrivateRoute>
            }
          />
          <Route
            path="/favorites"
            element={
              <PrivateRoute>
                <FavoritesPage />
              </PrivateRoute>
            }
          />
          <Route
            path="/create-event"
            element={
              <PrivateRoute>
                <CreateEvent />
              </PrivateRoute>
            }
          />

          {/* Invalid routes → Home */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </BrowserRouter>
    </FavoritesProvider>
  );
};

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
