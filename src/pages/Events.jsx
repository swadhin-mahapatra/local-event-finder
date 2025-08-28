import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import mockEvents from "../data/mockEvents.json"; // Using local mock data
import MapView from "../components/MapView";
import EventCard from "../components/EventCard";
import FilterBar from "../components/FilterBar";

const Events = () => {
  const [events, setEvents] = useState([]);
  const [filteredEvents, setFilteredEvents] = useState([]);
  const navigate = useNavigate();

  // Load mock events from the local JSON file on component mount
  useEffect(() => {
    setEvents(mockEvents);
    setFilteredEvents(mockEvents);
  }, []);

  // Filtering logic remains the same
  const handleFilter = (filters) => {
    let tempFiltered = [...events];
    if (filters.city) {
      tempFiltered = tempFiltered.filter((e) => e.city === filters.city);
    }
    if (filters.type) {
      tempFiltered = tempFiltered.filter((e) => e.type === filters.type);
    }
    if (filters.price) {
      tempFiltered = tempFiltered.filter((e) => e.freeOrPaid === filters.price);
    }
    setFilteredEvents(tempFiltered);
  };

  return (
    // The main container for the two-panel layout
    <div className="flex flex-col md:flex-row h-[calc(100vh-64px)]"> {/* Adjust 64px to your navbar's height */}
      
      <div className="hidden md:block md:w-2/5 lg:w-2/5 h-full">
        <MapView events={filteredEvents} />
      </div>
      
      <div className="w-full md:w-3/5 lg:w-3/5 flex flex-col">
        {/* Sticky FilterBar */}
        <div className="p-4 bg-white border-b border-gray-200 shadow-sm sticky top-0 z-10">
          <FilterBar events={events} onFilter={handleFilter} />
        </div>

        {/* Scrolling Event List */}
        <div className="flex-grow overflow-y-auto p-4 bg-gray-50">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold text-gray-800">Events</h2>
          </div>
          
          {filteredEvents.length > 0 ? (
            filteredEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))
          ) : (
            <p className="text-center text-gray-500 mt-8">No events match your criteria.</p>
          )}
        </div>
      </div>
      
    </div>
  );
};

export default Events;