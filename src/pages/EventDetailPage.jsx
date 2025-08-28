import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { FaCalendar, FaMapMarkerAlt, FaUsers, FaBuilding, FaTag } from 'react-icons/fa';
import mockEvents from '../data/mockEvents.json'; // Import your events data

const EventDetailPage = () => {
  const { eventId } = useParams();
  const event = mockEvents.find((e) => e.id === eventId);

  if (!event) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold">Event Not Found</h2>
        <Link to="/events" className="text-blue-600 hover:underline mt-4 inline-block">
          &larr; Back to Events
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="container mx-auto p-4 md:p-8">
        <div className="mb-6">
          <Link to="/events" className="flex items-center text-blue-600 font-semibold hover:underline">
            <span className="mr-2">&larr;</span> Back to All Events
          </Link>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column: Details */}
          <div className="lg:col-span-2 bg-white p-8 rounded-lg shadow-lg">
            <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight mb-4">{event.name}</h1>
            
            <div className="space-y-4 text-lg text-gray-600">
              <p className="flex items-center"><FaCalendar className="mr-3 text-blue-500" /> {new Date(event.start).toLocaleString()}</p>
              <p className="flex items-center"><FaMapMarkerAlt className="mr-3 text-blue-500" /> {event.fullAddress || event.city}</p>
              <p className="flex items-center"><FaUsers className="mr-3 text-blue-500" /> Capacity: {event.seatCapacity.toLocaleString()} people</p>
              <p className="flex items-center"><FaBuilding className="mr-3 text-blue-500" /> Organizer: {event.organizer}</p>
              <p className="flex items-center"><FaTag className="mr-3 text-blue-500" /> {event.freeOrPaid}</p>
            </div>

            <h2 className="text-2xl font-bold mt-8 mb-4 border-b pb-2">About this event</h2>
            <p className="text-gray-700 leading-relaxed">{event.description}</p>
            
            <button className="mt-8 w-full md:w-auto bg-green-600 text-white font-bold py-3 px-8 rounded-lg text-lg hover:bg-green-700 transition-colors">
              Register or Book Tickets
            </button>
          </div>

          {/* Right Column: Image */}
          <div className="lg:col-span-1">
            <img 
              src={event.image} 
              alt={event.name} 
              className="w-full h-full object-cover rounded-lg shadow-lg"
            />
          </div>

        </div>
      </div>
    </div>
  );
};

export default EventDetailPage;