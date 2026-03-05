import { useState, useEffect, useRef } from 'react';
import { Search, MapPin, X } from 'lucide-react';
import { fetchCitySuggestions } from '../utils/weatherApi';

// Popular Indian cities for quick search
const INDIAN_CITIES = [
  { name: 'Mumbai', state: 'Maharashtra', country: 'IN', lat: 19.0760, lon: 72.8777 },
  { name: 'Delhi', state: 'Delhi', country: 'IN', lat: 28.7041, lon: 77.1025 },
  { name: 'Bangalore', state: 'Karnataka', country: 'IN', lat: 12.9716, lon: 77.5946 },
  { name: 'Chennai', state: 'Tamil Nadu', country: 'IN', lat: 13.0827, lon: 80.2707 },
  { name: 'Kolkata', state: 'West Bengal', country: 'IN', lat: 22.5726, lon: 88.3639 },
  { name: 'Hyderabad', state: 'Telangana', country: 'IN', lat: 17.3850, lon: 78.4867 },
  { name: 'Pune', state: 'Maharashtra', country: 'IN', lat: 18.5204, lon: 73.8567 },
  { name: 'Ahmedabad', state: 'Gujarat', country: 'IN', lat: 23.0225, lon: 72.5714 },
  { name: 'Jaipur', state: 'Rajasthan', country: 'IN', lat: 26.9124, lon: 75.7873 },
  { name: 'Lucknow', state: 'Uttar Pradesh', country: 'IN', lat: 26.8467, lon: 80.9462 },
  { name: 'Chandigarh', state: 'Punjab', country: 'IN', lat: 30.7333, lon: 76.7794 },
  { name: 'Goa', state: 'Goa', country: 'IN', lat: 15.2993, lon: 74.1240 },
  { name: 'Srinagar', state: 'Jammu and Kashmir', country: 'IN', lat: 34.0837, lon: 74.7973 },
  { name: 'Shimla', state: 'Himachal Pradesh', country: 'IN', lat: 31.1048, lon: 77.1734 },
  { name: 'Patna', state: 'Bihar', country: 'IN', lat: 25.5941, lon: 85.1376 },
];

const SearchBar = ({ onCitySelect, isLoading }) => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [loadingSuggestions, setLoadingSuggestions] = useState(false);
  const searchRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const fetchSuggestions = async () => {
      if (query.length < 2) {
        setSuggestions([]);
        return;
      }

      setLoadingSuggestions(true);
      const results = await fetchCitySuggestions(query);
      setSuggestions(results);
      setLoadingSuggestions(false);
      setShowSuggestions(true);
    };

    const debounceTimer = setTimeout(fetchSuggestions, 300);
    return () => clearTimeout(debounceTimer);
  }, [query]);

  const handleSelect = (city) => {
    setQuery(city.name);
    setShowSuggestions(false);
    onCitySelect(city);
  };

  const handleClear = () => {
    setQuery('');
    setSuggestions([]);
    setShowSuggestions(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (suggestions.length > 0) {
      handleSelect(suggestions[0]);
    }
  };

  const handleIndianCityClick = (city) => {
    handleSelect(city);
  };

  const filteredIndianCities = query 
    ? INDIAN_CITIES.filter(city => 
        city.name.toLowerCase().includes(query.toLowerCase()) ||
        (city.state && city.state.toLowerCase().includes(query.toLowerCase()))
      ).slice(0, 5)
    : INDIAN_CITIES.slice(0, 8);

  return (
    <div ref={searchRef} className="relative w-full">
      <form onSubmit={handleSubmit}>
        <div className="relative group">
          <Search 
            className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/70 group-focus-within:text-white transition-colors" 
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => query.length >= 2 && setShowSuggestions(true)}
            placeholder="Search city..."
            className="w-full pl-12 pr-12 py-3.5 rounded-2xl glass text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/50 focus:bg-white/20 transition-all font-medium"
            disabled={isLoading}
          />
          {query && (
            <button
              type="button"
              onClick={handleClear}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/70 hover:text-white transition-colors hover:scale-110 active:scale-95"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
      </form>

      {!query && (
        <div className="absolute top-full left-0 right-0 mt-3 glass rounded-2xl overflow-hidden z-50 animate-fade-in backdrop-blur-xl">
          <div className="px-4 py-3 text-white/50 text-xs font-semibold uppercase tracking-wider border-b border-white/10 bg-white/5">
            Popular Indian Cities
          </div>
          <div className="flex flex-wrap gap-2 p-4">
            {filteredIndianCities.map((city, index) => (
              <button
                key={`${city.name}-${index}`}
                onClick={() => handleIndianCityClick(city)}
                className="px-4 py-2 rounded-xl glass hover:bg-white/25 text-white/80 hover:text-white text-sm font-medium transition-all hover:scale-105 active:scale-95 flex items-center gap-2 whitespace-nowrap"
              >
                <MapPin className="w-4 h-4" />
                {city.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {showSuggestions && (suggestions.length > 0 || loadingSuggestions) && (
        <div className="absolute top-full left-0 right-0 mt-3 glass rounded-2xl overflow-hidden z-50 animate-fade-in backdrop-blur-xl border border-white/25">
          {loadingSuggestions ? (
            <div className="p-6 text-white/70 text-center flex items-center justify-center gap-2">
              <div className="w-3 h-3 rounded-full bg-white/60 animate-bounce" style={{ animationDelay: '0s' }}></div>
              <div className="w-3 h-3 rounded-full bg-white/60 animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              <div className="w-3 h-3 rounded-full bg-white/60 animate-bounce" style={{ animationDelay: '0.4s' }}></div>
            </div>
          ) : (
            <ul>
              {suggestions.map((city, index) => (
                <li key={`${city.lat}-${city.lon}-${index}`} className={index !== suggestions.length - 1 ? 'border-b border-white/10' : ''}>
                  <button
                    onClick={() => handleSelect(city)}
                    className="w-full px-5 py-4 flex items-center gap-3 text-white hover:bg-white/15 transition-all text-left group hover:pl-7"
                  >
                    <MapPin className="w-5 h-5 text-white/70 flex-shrink-0 group-hover:text-white transition-colors" />
                    <div>
                      <span className="font-medium text-white">{city.name}</span>
                      {city.state && <span className="text-white/60 text-sm">, {city.state}</span>}
                      <span className="text-white/60 text-sm">, {city.country}</span>
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
