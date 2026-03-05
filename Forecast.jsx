import { Cloud, Sun, CloudRain, CloudSnow, Wind, Zap } from 'lucide-react';
import { convertTemp, getDayName } from '../utils/weatherApi';

const getForecastIcon = (icon) => {
  if (!icon) return <Cloud className="w-8 h-8" />;
  
  const iconNum = icon.slice(0, 2);
  
  // Check for specific weather conditions based on icon codes
  if (icon.includes('n')) {
    // Night icons
    if (iconNum === '01' || iconNum === '02') return <Cloud className="w-8 h-8" />;
  }
  
  switch (iconNum) {
    case '01': // clear sky
      return <Sun className="w-8 h-8" />;
    case '02': // few clouds
      return <Cloud className="w-8 h-8" />;
    case '03': // scattered clouds
    case '04': // broken clouds
      return <Cloud className="w-8 h-8" />;
    case '09': // shower rain
    case '10': // rain
      return <CloudRain className="w-8 h-8" />;
    case '11': // thunderstorm
      return <Zap className="w-8 h-8" />;
    case '13': // snow
      return <CloudSnow className="w-8 h-8" />;
    case '50': // mist
      return <Wind className="w-8 h-8" />;
    default:
      return <Cloud className="w-8 h-8" />;
  }
};

const Forecast = ({ forecast, unit }) => {
  if (!forecast || forecast.length === 0) return null;

  return (
    <div className="mt-8 animate-slide-up">
      {/* Section Header */}
      <div className="mb-6">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          <span>📅</span> 5-Day Forecast
        </h3>
        <p className="text-white/50 text-sm mt-1">Upcoming weather conditions</p>
      </div>
      
      {/* Forecast Cards Container */}
      <div className="flex gap-3 overflow-x-auto forecast-scroll pb-2 -mx-2 px-2">
        {forecast.map((day, index) => (
          <div
            key={day.date}
            className="flex-shrink-0 glass rounded-2xl p-6 min-w-[140px] flex flex-col items-center justify-between hover:bg-white/25 hover:scale-105 transition-all cursor-pointer group"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            {/* Day Name */}
            <div className="mb-4">
              <span className="text-white font-bold text-lg block">
                {getDayName(day.date).split(' ')[0]}
              </span>
              <span className="text-white/50 text-xs mt-1">
                {new Date(day.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
              </span>
            </div>
            
            {/* Weather Icon with Animation */}
            <div className="text-white/90 mb-4 group-hover:scale-125 transition-transform">
              <div className="relative">
                {getForecastIcon(day.icon)}
              </div>
            </div>
            
            {/* Temperature Range */}
            <div className="flex flex-col items-center gap-1">
              <div className="flex items-baseline gap-2">
                <span className="text-white font-bold text-2xl">
                  {convertTemp(day.tempMax, unit === 'fahrenheit')}°
                </span>
                <span className="text-white/50 text-lg">
                  {convertTemp(day.tempMin, unit === 'fahrenheit')}°
                </span>
              </div>
              <div className="h-1 w-12 bg-gradient-to-r from-orange-400 to-blue-400 rounded-full mt-2"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Forecast;
