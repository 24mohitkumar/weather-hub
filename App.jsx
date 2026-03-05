import { useState, useEffect, useCallback } from 'react';
import SearchBar from './components/SearchBar';
import CurrentWeather from './components/CurrentWeather';
import Forecast from './components/Forecast';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';
import { fetchCurrentWeather, fetchForecast, getWeatherBackground } from './utils/weatherApi';

function App() {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [unit, setUnit] = useState('fahrenheit');
  const [background, setBackground] = useState('bg-gradient-to-br from-[#FF8C42] to-[#FF5E62]');

  const handleCitySelect = useCallback(async (city) => {
    setLoading(true);
    setError(null);
    
    try {
      const [weatherData, forecastData] = await Promise.all([
        fetchCurrentWeather(city.lat, city.lon),
        fetchForecast(city.lat, city.lon)
      ]);
      
      setWeather(weatherData);
      setForecast(forecastData);
      
      const newBackground = getWeatherBackground(
        weatherData.condition,
        weatherData.icon
      );
      setBackground(newBackground);
      
    } catch (err) {
      setError(err.message || 'Failed to fetch weather data');
      setWeather(null);
      setForecast([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const handleUnitChange = useCallback(() => {
    setUnit(prev => prev === 'celsius' ? 'fahrenheit' : 'celsius');
  }, []);

  useEffect(() => {
    handleCitySelect({ name: 'Mumbai', lat: 19.0760, lon: 72.8777 });
  }, [handleCitySelect]);

  return (
    <div className={`min-h-screen ${background} bg-transition relative overflow-hidden`}>
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 w-40 h-40 bg-white/5 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-white/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="relative z-10 flex flex-col items-center justify-start py-8 px-4 sm:px-6 min-h-screen">
        <div className="w-full max-w-2xl">
          {/* Header Section */}
          <div className="text-center mb-6 animate-fade-in">
            <div className="inline-block mb-3">
              <div className="text-4xl">🌤️</div>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-white tracking-tight mb-1">
              Weather Hub
            </h1>
            <p className="text-white/60 text-base">Stay updated with real-time weather</p>
          </div>

          {/* Main Card */}
          <div className="glass-premium rounded-3xl p-6 sm:p-8 card-enter shadow-lg w-full">
            {/* Search Bar */}
            <div className="mb-8">
              <SearchBar 
                onCitySelect={handleCitySelect} 
                isLoading={loading}
              />
            </div>

            {/* Divider */}
            <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent mb-8"></div>

            {/* Content */}
            {loading && <LoadingSpinner />}
            
            {error && <ErrorMessage message={error} />}
            
            {!loading && !error && weather && (
              <>
                <CurrentWeather 
                  weather={weather} 
                  unit={unit}
                  onUnitChange={handleUnitChange}
                />
                <Forecast 
                  forecast={forecast}
                  unit={unit}
                />
              </>
            )}

            {/* Empty State */}
            {!loading && !error && !weather && (
              <div className="text-center py-16">
                <div className="text-4xl mb-4 opacity-50">🔍</div>
                <p className="text-white/60 text-lg">Search for a city to see the weather</p>
              </div>
            )}
          </div>

          {/* Footer */}
          <p className="text-center text-white/50 text-xs mt-8 mb-8">
              
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
