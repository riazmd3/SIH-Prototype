import React, { useState } from 'react';
import { 
  Cloud, 
  Sun, 
  CloudRain, 
  CloudSnow,
  Wind,
  Thermometer,
  Droplets,
  Eye,
  MapPin
} from 'lucide-react';

interface WeatherData {
  date: string;
  condition: 'sunny' | 'cloudy' | 'rainy' | 'stormy';
  temperature: { min: number; max: number };
  humidity: number;
  windSpeed: number;
  rainfall: number;
  visibility: number;
}

const weatherData: WeatherData[] = [
  {
    date: '2025-01-16',
    condition: 'sunny',
    temperature: { min: 18, max: 32 },
    humidity: 65,
    windSpeed: 12,
    rainfall: 0,
    visibility: 10
  },
  {
    date: '2025-01-17',
    condition: 'cloudy',
    temperature: { min: 20, max: 28 },
    humidity: 78,
    windSpeed: 15,
    rainfall: 0,
    visibility: 8
  },
  {
    date: '2025-01-18',
    condition: 'rainy',
    temperature: { min: 19, max: 25 },
    humidity: 89,
    windSpeed: 18,
    rainfall: 15,
    visibility: 5
  },
  {
    date: '2025-01-19',
    condition: 'stormy',
    temperature: { min: 17, max: 23 },
    humidity: 92,
    windSpeed: 25,
    rainfall: 45,
    visibility: 3
  },
  {
    date: '2025-01-20',
    condition: 'rainy',
    temperature: { min: 18, max: 26 },
    humidity: 85,
    windSpeed: 20,
    rainfall: 25,
    visibility: 6
  },
  {
    date: '2025-01-21',
    condition: 'cloudy',
    temperature: { min: 21, max: 29 },
    humidity: 72,
    windSpeed: 14,
    rainfall: 5,
    visibility: 7
  },
  {
    date: '2025-01-22',
    condition: 'sunny',
    temperature: { min: 22, max: 33 },
    humidity: 58,
    windSpeed: 10,
    rainfall: 0,
    visibility: 10
  }
];

const locations = [
  'Chennai, Tamil Nadu',
  'Mumbai, Maharashtra', 
  'Delhi, Delhi',
  'Bangalore, Karnataka',
  'Hyderabad, Telangana',
  'Kolkata, West Bengal',
  'Pune, Maharashtra'
];

interface Props {
  language: 'en' | 'hi' | 'ta' | 'te';
}

export default function WeatherPrediction({ language }: Props) {
  const [selectedLocation, setSelectedLocation] = useState(locations[0]);

  const getWeatherIcon = (condition: string, size: string = 'w-8 h-8') => {
    switch (condition) {
      case 'sunny':
        return <Sun className={`${size} text-yellow-500`} />;
      case 'cloudy':
        return <Cloud className={`${size} text-gray-500`} />;
      case 'rainy':
        return <CloudRain className={`${size} text-blue-500`} />;
      case 'stormy':
        return <CloudSnow className={`${size} text-purple-500`} />;
      default:
        return <Sun className={`${size} text-yellow-500`} />;
    }
  };

  const getConditionName = (condition: string) => {
    const conditions: { [key: string]: string } = {
      'sunny': 'Sunny',
      'cloudy': 'Cloudy',
      'rainy': 'Rainy',
      'stormy': 'Stormy'
    };
    return conditions[condition] || 'Clear';
  };

  const today = weatherData[0];

  return (
    <div className="space-y-8">
      {/* Current Weather */}
      <div className="bg-gradient-to-br from-blue-400 via-purple-500 to-indigo-600 rounded-3xl p-8 text-white shadow-2xl">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <MapPin className="w-6 h-6" />
            <select
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              className="bg-white/20 backdrop-blur-sm border border-white/30 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-white/50"
            >
              {locations.map(location => (
                <option key={location} value={location} className="text-gray-800">
                  {location}
                </option>
              ))}
            </select>
          </div>
          <div className="text-right">
            <div className="text-sm opacity-80">Today</div>
            <div className="text-lg font-semibold">
              {new Date(today.date).toLocaleDateString('en-IN', { 
                weekday: 'long', 
                month: 'short', 
                day: 'numeric' 
              })}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="flex items-center space-x-6">
            {getWeatherIcon(today.condition, 'w-20 h-20')}
            <div>
              <div className="text-5xl font-bold mb-2">{today.temperature.max}°C</div>
              <div className="text-xl opacity-80">{getConditionName(today.condition)}</div>
              <div className="text-sm opacity-70">Feels like {today.temperature.min}-{today.temperature.max}°C</div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Droplets className="w-5 h-5" />
                <span className="text-sm">Humidity</span>
              </div>
              <div className="text-2xl font-bold">{today.humidity}%</div>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Wind className="w-5 h-5" />
                <span className="text-sm">Wind</span>
              </div>
              <div className="text-2xl font-bold">{today.windSpeed} km/h</div>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
              <div className="flex items-center space-x-2 mb-2">
                <CloudRain className="w-5 h-5" />
                <span className="text-sm">Rainfall</span>
              </div>
              <div className="text-2xl font-bold">{today.rainfall} mm</div>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Eye className="w-5 h-5" />
                <span className="text-sm">Visibility</span>
              </div>
              <div className="text-2xl font-bold">{today.visibility} km</div>
            </div>
          </div>
        </div>
      </div>

      {/* 7-Day Forecast */}
      <div className="bg-white/90 backdrop-blur-md rounded-3xl p-8 shadow-xl border border-white/30">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
          <Cloud className="w-6 h-6 mr-2 text-blue-600" />
          7-Day Forecast
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-7 gap-4">
          {weatherData.map((day, index) => (
            <div
              key={index}
              className={`p-4 rounded-xl border-2 transition-all ${
                index === 0
                  ? 'bg-gradient-to-br from-blue-100 to-purple-100 border-blue-300 scale-105'
                  : 'bg-white/50 border-gray-200 hover:bg-white/80'
              }`}
            >
              <div className="text-center">
                <div className="text-sm font-medium text-gray-600 mb-2">
                  {index === 0 ? 'Today' : new Date(day.date).toLocaleDateString('en-IN', { weekday: 'short' })}
                </div>
                <div className="flex justify-center mb-3">
                  {getWeatherIcon(day.condition)}
                </div>
                <div className="text-lg font-bold text-gray-800">{day.temperature.max}°</div>
                <div className="text-sm text-gray-600">{day.temperature.min}°</div>
                <div className="text-xs text-gray-500 mt-2">{getConditionName(day.condition)}</div>
                {day.rainfall > 0 && (
                  <div className="text-xs text-blue-600 mt-1 font-medium">{day.rainfall}mm</div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Weather Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Temperature Chart */}
        <div className="bg-white/90 backdrop-blur-md rounded-3xl p-8 shadow-xl border border-white/30">
          <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
            <Thermometer className="w-5 h-5 mr-2 text-red-500" />
            Temperature Trend
          </h3>
          <div className="h-48 flex items-end space-x-2">
            {weatherData.map((day, index) => (
              <div key={index} className="flex-1 flex flex-col items-center">
                <div className="relative w-full">
                  {/* Max temperature bar */}
                  <div
                    className="bg-gradient-to-t from-red-400 to-red-300 rounded-t-lg w-full transition-all duration-500"
                    style={{ height: `${(day.temperature.max / 35) * 120}px` }}
                  ></div>
                  {/* Min temperature bar */}
                  <div
                    className="bg-gradient-to-t from-blue-400 to-blue-300 rounded-b-lg w-full transition-all duration-500"
                    style={{ height: `${(day.temperature.min / 35) * 80}px` }}
                  ></div>
                </div>
                <div className="text-xs text-gray-600 mt-2 text-center">
                  <div className="font-semibold">{day.temperature.max}°</div>
                  <div className="text-blue-600">{day.temperature.min}°</div>
                  <div>{new Date(day.date).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Rainfall Chart */}
        <div className="bg-white/90 backdrop-blur-md rounded-3xl p-8 shadow-xl border border-white/30">
          <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
            <CloudRain className="w-5 h-5 mr-2 text-blue-500" />
            Rainfall Prediction
          </h3>
          <div className="h-48 flex items-end space-x-2">
            {weatherData.map((day, index) => (
              <div key={index} className="flex-1 flex flex-col items-center">
                <div
                  className="bg-gradient-to-t from-blue-500 to-blue-300 rounded-t-lg w-full transition-all duration-500"
                  style={{ height: `${(day.rainfall / 50) * 180}px` }}
                ></div>
                <div className="text-xs text-gray-600 mt-2 text-center">
                  <div className="font-semibold">{day.rainfall}mm</div>
                  <div>{new Date(day.date).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}