import React from 'react';
import { useParams } from 'react-router-dom';
import { HashLink } from 'react-router-hash-link'; // 1. Import HashLink
import { servicesData } from '../data/servicesData'; // Import the data

const ServiceDetailPage = () => {
  const { serviceId } = useParams();
  const service = servicesData.find((s) => s.id === parseInt(serviceId));

  if (!service) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold">Service Not Found</h2>
        {/* You can use a regular Link here as it just goes to the homepage */}
        <HashLink to="/" className="text-blue-600 hover:underline mt-4 inline-block">
          &larr; Back to Home
        </HashLink>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <div className="bg-white rounded-lg shadow-xl overflow-hidden">
        <img
          src={service.image}
          alt={service.title}
          className="w-full h-96 object-cover"
        />
        <div className="p-8">
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
            {service.title}
          </h1>
          <p className="mt-6 text-lg text-gray-600 leading-relaxed">
            {service.description}
          </p>
          <div className="mt-8">
            {/* 2. Use HashLink and point it to the correct section id */}
            <HashLink 
              to="/#services-section" 
              className="text-blue-600 font-semibold hover:underline"
            >
              &larr; Back to All Services
            </HashLink>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceDetailPage;