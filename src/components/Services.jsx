import React, { useState } from "react";
import { Link } from "react-router-dom";
import { servicesData } from '../data/servicesData'; // Assuming you have this data file

const Services = () => {
  const [activeId, setActiveId] = useState(null);

  return (
    // The id is added to the main container div
    <div id="services-section" className="bg-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-sm font-semibold text-gray-500 tracking-widest uppercase">
          Our Services
        </h2>
        <p className="mt-4 text-3xl font-bold text-gray-800">
          What We Can Do For You
        </p>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service) => (
            <Link to={`/services/${service.id}`} key={service.id}>
              <div
                className="relative h-80 w-full overflow-hidden rounded-lg shadow-lg cursor-pointer"
                onMouseEnter={() => setActiveId(service.id)}
                onMouseLeave={() => setActiveId(null)}
              >
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-500 ease-in-out transform hover:scale-110"
                />
                <div
                  className={`absolute inset-0 flex items-center justify-center p-4 bg-black bg-opacity-60 transition-opacity duration-300 ${
                    activeId === service.id ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <p className="text-xl text-white font-semibold text-center">
                    {service.title}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;