// OpenWeatherMap API configuration
// Note: Replace with your own API key from https://openweathermap.org/api
const API_KEY = '4d8fb5b93d4af21d66a2948710284366'; // OpenWeatherMap API key
const BASE_URL = 'https://api.openweathermap.org/data/2.5';
const GEO_URL = 'https://api.openweathermap.org/geo/1.0/direct';

export const fetchCitySuggestions = async (query) => {
  if (!query || query.length < 2) return [];
  
  try {
    const response = await fetch(
      `${GEO_URL}?q=${encodeURIComponent(query)}&limit=5&appid=${API_KEY}`
    );
    
    if (!response.ok) throw new Error('Failed to fetch suggestions');
    
    const data = await response.json();
    return data.map(city => ({
      name: city.name,
      state: city.state,
      country: city.country,
      lat: city.lat,
      lon: city.lon
    }));
  } catch (error) {
    console.error('Error fetching suggestions:', error);
    return [];
  }
};

export const fetchCurrentWeather = async (lat, lon) => {
  try {
    const response = await fetch(
      `${BASE_URL}/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
    );
    
    if (!response.ok) {
      if (response.status === 404) throw new Error('City not found');
      throw new Error('Failed to fetch weather data');
    }
    
    const data = await response.json();
    return {
      city: data.name,
      country: data.sys.country,
      temp: data.main.temp,
      feelsLike: data.main.feels_like,
      humidity: data.main.humidity,
      pressure: data.main.pressure,
      windSpeed: data.wind.speed,
      description: data.weather[0].description,
      icon: data.weather[0].icon,
      condition: data.weather[0].main,
      visibility: data.visibility,
      clouds: data.clouds.all,
      sunrise: data.sys.sunrise,
      sunset: data.sys.sunset,
      dt: data.dt,
      timezone: data.timezone,
      lat: lat,
      lon: lon
    };
  } catch (error) {
    console.error('Error fetching current weather:', error);
    throw error;
  }
};

export const fetchForecast = async (lat, lon) => {
  try {
    const response = await fetch(
      `${BASE_URL}/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
    );
    
    if (!response.ok) throw new Error('Failed to fetch forecast');
    
    const data = await response.json();
    
    // Group by day and get daily min/max
    const dailyForecasts = {};
    
    data.list.forEach(item => {
      const date = new Date(item.dt * 1000);
      const dayKey = date.toISOString().split('T')[0];
      
      if (!dailyForecasts[dayKey]) {
        dailyForecasts[dayKey] = {
          date: dayKey,
          temps: [],
          icons: [],
          descriptions: []
        };
      }
      
      dailyForecasts[dayKey].temps.push(item.main.temp);
      dailyForecasts[dayKey].icons.push(item.weather[0].icon);
      dailyForecasts[dayKey].descriptions.push(item.weather[0].description);
    });
    
    // Convert to array and get min/max
    const forecast = Object.values(dailyForecasts)
      .slice(1, 6) // Skip today, get next 5 days
      .map(day => ({
        date: day.date,
        tempMin: Math.min(...day.temps),
        tempMax: Math.max(...day.temps),
        icon: day.icons[Math.floor(day.icons.length / 2)],
        description: day.descriptions[Math.floor(day.descriptions.length / 2)]
      }));
    
    return forecast;
  } catch (error) {
    console.error('Error fetching forecast:', error);
    throw error;
  }
};

// Calculate UV Index approximation based on time and location
export const calculateUVIndex = (sunrise, sunset, timezone) => {
  const now = Math.floor(Date.now() / 1000);
  const isDaylight = now >= sunrise && now <= sunset;
  
  if (!isDaylight) return 0;
  
  // Simplified UV calculation - real implementation would use more factors
  const hour = new Date(now * 1000).getUTCHours() + (timezone / 3600);
  const midday = 12;
  const distanceFromMidday = Math.abs(hour - midday);
  const uvIntensity = Math.max(0, 10 - distanceFromMidday * 1.5);
  
  return Math.round(uvIntensity);
};

// Convert temperature between Celsius and Fahrenheit
export const convertTemp = (celsius, toFahrenheit = false) => {
  if (toFahrenheit) {
    return Math.round((celsius * 9/5) + 32);
  }
  return Math.round(celsius);
};

// Get day name from date
export const getDayName = (dateString) => {
  const date = new Date(dateString);
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  
  if (date.toDateString() === today.toDateString()) return 'Today';
  if (date.toDateString() === tomorrow.toDateString()) return 'Tomorrow';
  
  return date.toLocaleDateString('en-US', { weekday: 'short' });
};

// Get weather background class based on condition
export const getWeatherBackground = (condition, icon) => {
  const isNight = icon && icon.includes('n');
  
  switch (condition) {
    case 'Clear':
      return isNight 
        ? 'bg-gradient-to-br from-[#1A1A2E] to-[#16213E]' // Night
        : 'bg-gradient-to-br from-[#FF8C42] to-[#FF5E62]'; // Sunny
    case 'Clouds':
      return 'bg-gradient-to-br from-[#636666] to-[#9CA3AF]'; // Cloudy
    case 'Rain':
    case 'Drizzle':
    case 'Thunderstorm':
      return 'bg-gradient-to-br from-[#1E3A5F] to-[#3B82F6]'; // Rainy
    case 'Snow':
      return 'bg-gradient-to-br from-[#E0F2FE] to-[#7DD3FC]'; // Snowy
    case 'Mist':
    case 'Fog':
    case 'Haze':
      return 'bg-gradient-to-br from-[#6B7280] to-[#9CA3AF]'; // Foggy
    default:
      return 'bg-gradient-to-br from-[#FF8C42] to-[#FF5E62]'; // Default sunny
  }
};
