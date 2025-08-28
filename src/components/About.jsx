import React from 'react';
// Import the icons you need from the library
import { FaMapMarkerAlt, FaPhone, FaEnvelope } from 'react-icons/fa';

const About = () => {
  return (
    <div className="bg-[#fdfaf6] py-16 px-4 sm:px-6 lg:px-8 font-serif">
      <div className="max-w-7xl mx-auto">
        
        {/* About Text Section */}
        <div className="text-center md:text-left max-w-4xl mx-auto">
          <p className="text-sm text-gray-500 tracking-widest uppercase">About</p>
          <p className="mt-4 text-lg text-gray-600 leading-relaxed">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Amet facilis voluptas provident animi corrupti dolor, ipsum deleniti perferendis veniam neque labore enim odio ratione. Ad commodi rem corporis soluta sed reprehenderit a quasi nihil, odit aperiam exercitationem? Suscipit rerum quibusdam inventore atque veritatis accusantium excepturi, molestias optio perferendis aliquam harum, amet dolore! Animi consequuntur officiis modi eius cumque reiciendis harum ipsum praesentium numquam fugit?
          </p>
        </div>

        {/* Contact Cards Section */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          
          {/* Address Card */}
          <div className="border border-gray-300 p-8">
            <FaMapMarkerAlt className="h-8 w-8 mx-auto text-gray-600" />
            <h3 className="mt-4 text-xl font-semibold">Address</h3>
            <p className="mt-2 text-gray-500">Any where, Any City, 4521</p>
          </div>

          {/* Call Us Card */}
          <div className="border border-gray-300 p-8">
            <FaPhone className="h-8 w-8 mx-auto text-gray-600" />
            <h3 className="mt-4 text-xl font-semibold">Call Us</h3>
            <p className="mt-2 text-gray-500">Call Us: +92-321-1111111</p>
          </div>

          {/* Mail Us Card */}
          <div className="border border-gray-300 p-8">
            <FaEnvelope className="h-8 w-8 mx-auto text-gray-600" />
            <h3 className="mt-4 text-xl font-semibold">Mail Us</h3>
            <p className="mt-2 text-gray-500">zk@gmail.com</p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default About;