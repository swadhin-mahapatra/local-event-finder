import React from 'react';
import aboutImage from '../assets/about-us-image.jpg';
import { useNavigate } from "react-router-dom";

const AboutPage = () => {
  
  const navigate = useNavigate();
  return (
    <div className="bg-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          {/* Left Column: Text Content */}
          <div className="text-left">
            <p className="text-base font-semibold text-green-600 tracking-wide uppercase">
              About Us
            </p>
            <h1 className="mt-2 text-4xl font-extrabold text-gray-900 tracking-tight sm:text-5xl">
              Your Gateway to Unforgettable Events
            </h1>
            <p className="mt-6 text-lg text-gray-600">
              At Event Finder, our mission is to make discovering local happenings accessible and enjoyable for everyone. We believe that finding the perfect event should be a simple and seamless experience, allowing you to focus on what truly matters: creating lasting memories.
            </p>
            <p className="mt-4 text-lg text-gray-600">
              Our platform offers a vast selection of events, from luxury concerts to cozy community meetups, all in one place. With our user-friendly interface and powerful search tools, you can easily compare options, see what your friends are up to, and book your next adventure with confidence and ease.
            </p>
          </div>

          {/* Right Column: Image */}
          <div className="mt-10 md:mt-0">
            <img 
              src={aboutImage} 
              alt="People enjoying an event" 
              className="rounded-lg shadow-xl w-full h-full object-cover"
            />
          </div>

        </div>
      </div>
    </div>
  );
};

export default AboutPage;