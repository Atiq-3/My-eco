import React, { useState } from "react";
import { MapPin, Locate } from "lucide-react";

function LocationSelector() {
  const [location, setLocation] = useState("Select your location");
  const [input, setInput] = useState("");
  const [suggestions, setSuggestions] = useState([]);

  // Detect location using browser GPS
  const handleDetectLocation = () => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(async (position) => {
        const { latitude, longitude } = position.coords;

        const res = await fetch(
          `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`
        );

        const data = await res.json();
        const city =
          data.address.city || data.address.town || data.address.village;
        setLocation(city || "Location found");
        setInput("");
        setSuggestions([]);
      });
    } else {
      alert("Geolocation not supported");
    }
  };

  // Search suggestions limited to India
  const handleSearch = async (value) => {
    setInput(value);
    if (value.length < 2) {
      setSuggestions([]);
      return;
    }

    const res = await fetch(
      `https://nominatim.openstreetmap.org/search?city=${value}&countrycodes=IN&format=json`
    );
    const data = await res.json();
    setSuggestions(data);
  };

  const handleSelectSuggestion = (cityName) => {
    setLocation(cityName);
    setInput("");
    setSuggestions([]);
  };

  return (
    <div className="relative flex flex-col">
      <div className="flex items-center space-x-2 text-sm font-medium text-black">
        <MapPin className="w-5 h-5 text-orange-500" />
        <input
          type="text"
          value={input}
          onChange={(e) => handleSearch(e.target.value)}
          placeholder={location}
          className="border-b border-gray-300 px-2 focus:outline-none focus:border-orange-500 bg-transparent placeholder-black"
        />
        <button
          onClick={handleDetectLocation}
          className="flex items-center text-xs text-orange-500 hover:underline"
        >
          <Locate className="w-4 h-4 mr-1" />
          Use GPS
        </button>
      </div>

      {/* Suggestion dropdown list */}
      {suggestions.length > 0 && (
        <ul className="absolute top-full mt-1 bg-white border rounded shadow z-10 w-64">
          {suggestions.map((sug) => (
            <li
              key={sug.place_id}
              onClick={() => handleSelectSuggestion(sug.display_name)}
              className="px-3 py-2 hover:bg-orange-100 cursor-pointer text-sm"
            >
              {sug.display_name}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default LocationSelector;

