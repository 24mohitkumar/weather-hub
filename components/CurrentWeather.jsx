import { Cloud, Sun, CloudRain, CloudSnow, Wind, Droplets, Thermometer, Zap } from 'lucide-react';
import { convertTemp, calculateUVIndex } from '../utils/weatherApi';

const getWeatherIcon = (condition, icon, size = 'md') => {
  const iconSize = size === 'lg' ? 'w-24 h-24' : size === 'md' ? 'w-12 h-12' : 'w-8 h-8';
  
  // Check if it's night time
  const isNight = icon && icon.includes('n');
  
  switch (condition) {
    case 'Clear':
      return isNight 
        ? <Cloud size={24} className={iconSize} /> 
        : <Sun size={24} className={iconSize} />;
    case 'Clouds':
      return <Cloud size={24} className={iconSize} />;
    case 'Rain':
    case 'Drizzle':
      return <CloudRain size={24} className={iconSize} />;
    case 'Snow':
      return <CloudSnow size={24} className={iconSize} />;
    case 'Thunderstorm':
      return <Zap size={24} className={iconSize} />;
    default:
      return isNight 
        ? <Cloud size={24} className={iconSize} /> 
        : <Sun size={24} className={iconSize} />;
  }
};

const CurrentWeather = ({ weather, unit, onUnitChange }) => {
  if (!weather) return null;

  const uvIndex = calculateUVIndex(weather.sunrise, weather.sunset, weather.timezone);

  const getUVLevel = (uv) => {
    if (uv <= 2) return { level: 'Low', color: 'text-green-400', bg: 'bg-green-400/20' };
    if (uv <= 5) return { level: 'Moderate', color: 'text-yellow-400', bg: 'bg-yellow-400/20' };
    if (uv <= 7) return { level: 'High', color: 'text-orange-400', bg: 'bg-orange-400/20' };
    if (uv <= 10) return { level: 'Very High', color: 'text-red-400', bg: 'bg-red-400/20' };
    return { level: 'Extreme', color: 'text-purple-400', bg: 'bg-purple-400/20' };
  };

  const uvInfo = getUVLevel(uvIndex);

  return (
    <div className="animate-fade-in">
      {/* Main Weather Display */}
      <div className="text-center mb-8">
        {/* Weather Icon with animation */}
        <div className="flex justify-center mb-6">
          <div className="text-white icon-bounce relative">
            <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-full blur-2xl opacity-50 animate-pulse"></div>
            <div className="relative">
              {getWeatherIcon(weather.condition, weather.icon, 'lg')}
            </div>
          </div>
        </div>

        {/* City & Country */}
        <div className="mb-6">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-2">
            {weather.city}
          </h2>
          <p className="text-white/60 text-lg">{weather.country}</p>
        </div>

        {/* Temperature */}
        <div className="mb-2">
          <div className="flex items-center justify-center gap-4">
            <span className="text-8xl md:text-9xl font-light text-white number-transition">
              {convertTemp(weather.temp, unit === 'fahrenheit')}
            </span>
            <div className="flex flex-col gap-2">
<button
                onClick={onUnitChange}
                className="px-4 py-2 glass rounded-xl text-white/80 hover:text-white font-bold text-2xl transition-all hover:bg-white/25 active:scale-95"
                title="Toggle temperature unit"
              >
                °{unit === 'celsius' ? 'C' : 'F'}
              </button>
            </div>
          </div>
        </div>

        {/* Weather Description */}
        <p className="text-xl font-medium text-white/80 capitalize mb-8">
          {weather.description}
        </p>
      </div>

      {/* Divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent mb-8"></div>

      {/* Weather Details Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {/* Feels Like */}
        <div className="glass rounded-2xl p-5 flex flex-col items-center hover:bg-white/20 transition-all hover:scale-105 cursor-default group">
          <div className="relative mb-3">
            <Thermometer className="w-8 h-8 text-white/70 group-hover:text-white transition-colors" />
          </div>
          <span className="text-white/60 text-xs font-semibold uppercase mb-2">Feels Like</span>
          <span className="text-white font-bold text-2xl">
            {convertTemp(weather.feelsLike, unit === 'fahrenheit')}°
          </span>
        </div>

        {/* Humidity */}
        <div className="glass rounded-2xl p-5 flex flex-col items-center hover:bg-white/20 transition-all hover:scale-105 cursor-default group">
          <div className="relative mb-3">
            <Droplets className="w-8 h-8 text-blue-300/70 group-hover:text-blue-300 transition-colors" />
          </div>
          <span className="text-white/60 text-xs font-semibold uppercase mb-2">Humidity</span>
          <span className="text-white font-bold text-2xl">
            {weather.humidity}%
          </span>
        </div>

        {/* Wind Speed */}
        <div className="glass rounded-2xl p-5 flex flex-col items-center hover:bg-white/20 transition-all hover:scale-105 cursor-default group">
          <div className="relative mb-3">
            <Wind className="w-8 h-8 text-cyan-300/70 group-hover:text-cyan-300 transition-colors" />
          </div>
          <span className="text-white/60 text-xs font-semibold uppercase mb-2">Wind</span>
          <span className="text-white font-bold text-2xl">
            {weather.windSpeed.toFixed(1)} m/s
          </span>
        </div>

        {/* UV Index */}
        <div className={`${uvInfo.bg} rounded-2xl p-5 flex flex-col items-center backdrop-blur-md border border-white/20 hover:border-white/40 transition-all hover:scale-105 cursor-default group`}>
          <div className="relative mb-3">
            <Sun className={`w-8 h-8 ${uvInfo.color} transition-colors`} />
          </div>
          <span className="text-white/60 text-xs font-semibold uppercase mb-2">UV Index</span>
          <span className={`font-bold text-2xl ${uvInfo.color}`}>
            {uvIndex} <span className="text-xs">{uvInfo.level}</span>
          </span>
        </div>
      </div>

      {/* Additional Details Row */}
      <div className="grid grid-cols-2 gap-4">
        {/* Visibility */}
        <div className="glass rounded-2xl px-5 py-4 flex items-center justify-between hover:bg-white/20 transition-all">
          <div>
            <span className="text-white/60 text-xs font-semibold uppercase block mb-1">Visibility</span>
            <span className="text-white font-bold text-lg">{(weather.visibility / 1000).toFixed(1)} km</span>
          </div>
          <div className="text-white/50">👁️</div>
        </div>

        {/* Pressure */}
        <div className="glass rounded-2xl px-5 py-4 flex items-center justify-between hover:bg-white/20 transition-all">
          <div>
            <span className="text-white/60 text-xs font-semibold uppercase block mb-1">Pressure</span>
            <span className="text-white font-bold text-lg">{weather.pressure} hPa</span>
          </div>
          <div className="text-white/50">📊</div>
        </div>
      </div>
    </div>
  );
};

export default CurrentWeather;
