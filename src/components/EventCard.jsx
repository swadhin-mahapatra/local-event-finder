import { useContext } from "react";
import { Link } from "react-router-dom";
import { FavoritesContext } from "../context/FavoritesContext";
import { FaCalendar, FaMapMarkerAlt, FaTag, FaHeart } from "react-icons/fa";
import eventImagePlaceholder from "../assets/event-placeholder.jpg"; // Create or add a placeholder image in your assets

export default function EventCard({ event }) {
  const { favorites, toggleFavorite } = useContext(FavoritesContext);
  const isFavorite = favorites.some((fav) => fav.id === event.id);

  // Improved date and time formatting for better readability
  const eventDate = new Date(event.start).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const eventTime = new Date(event.start).toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col md:flex-row mb-6 hover:shadow-xl transition-shadow duration-300">
      {/* Event Image */}
      <img
        src={event.image || eventImagePlaceholder}
        alt={event.name}
        className="w-full md:w-48 h-56 md:h-auto object-cover"
      />

      {/* Event Details */}
      <div className="p-4 flex flex-col justify-between w-full">
        <div>
          <h3 className="font-bold text-xl mb-2 text-gray-800">{event.name}</h3>

          <div className="flex items-center text-gray-600 text-sm mb-2">
            <FaCalendar className="mr-2 text-gray-400" />
            <span>
              {eventDate} at {eventTime}
            </span>
          </div>

          <div className="flex items-center text-gray-600 text-sm mb-2">
            <FaMapMarkerAlt className="mr-2 text-gray-400" />
            <span>{event.city}</span>
          </div>

          <div className="flex items-center text-gray-600 text-sm">
            <FaTag className="mr-2 text-gray-400" />
            <span>{event.freeOrPaid || "Not specified"}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-between mt-4">
          <Link to={`/events/${event.id}`}>
            <button className="bg-blue-600 text-white font-semibold py-2 px-5 rounded-lg hover:bg-blue-700 transition-colors text-sm">
              View Details
            </button>
          </Link>

          <button
            onClick={() => toggleFavorite(event)}
            className="flex items-center text-sm font-medium p-2 rounded-full hover:bg-gray-100 transition-colors"
            aria-label={
              isFavorite ? "Remove from favorites" : "Add to favorites"
            }
          >
            <FaHeart
              className={`transition-colors duration-300 ${
                isFavorite ? "text-red-500" : "text-gray-400 hover:text-red-400"
              }`}
              size={22}
            />
          </button>
        </div>
      </div>
    </div>
  );
}
