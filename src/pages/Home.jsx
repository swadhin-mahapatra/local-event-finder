import React from "react";
import { useNavigate } from "react-router-dom";
import headerImage from "../assets/Header.jpg";
import Services from "../components/Services";
import About from "../components/About";

const Home = () => {
  const navigate = useNavigate();
  return (
    <div>
      <div className="relative w-full h-screen">
        <img
          src={headerImage}
          alt="Events Banner"
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 flex items-center justify-center">
          <div className="bg-white p-8 md:p-12 text-center shadow-lg max-w-md mx-4">
            <p className="text-lg text-gray-500 italic">Event Finder</p>
            <h1 className="text-3xl md:text-4xl font-bold mt-2 text-gray-800">
              Your Personal Event Finder
            </h1>
            <p className="mt-4 text-gray-600">
              Discover, create, and track events around you with ease! 🎉
            </p>
            <button onClick={() => navigate("/login")}
            className="mt-6 bg-black text-white font-bold py-3 px-8 hover:bg-gray-800 transition-colors duration-300">
              BOOK NOW
            </button>
          </div>
        </div>
      </div>

      <Services />

      <About />
      <footer className="bg-blue-900 text-white text-center p-4">
        <p>© {new Date().getFullYear()} EventFind. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Home;
