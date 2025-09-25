import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  Search, 
  MapPin, 
  BarChart3,
  ArrowUp,
  ArrowDown,
  IndianRupee,
  Calendar
} from 'lucide-react';

interface MarketPrice {
  crop: string;
  city: string;
  state: string;
  price: number;
  change: number;
  trend: 'up' | 'down' | 'stable';
  unit: string;
  date: string;
}

interface PriceHistory {
  date: string;
  price: number;
}

const marketData: MarketPrice[] = [
  { crop: 'Paddy', city: 'Chennai', state: 'Tamil Nadu', price: 2850, change: 5.2, trend: 'up', unit: 'per quintal', date: '2025-01-15' },
  { crop: 'Paddy', city: 'Mumbai', state: 'Maharashtra', price: 2920, change: 3.1, trend: 'up', unit: 'per quintal', date: '2025-01-15' },
  { crop: 'Paddy', city: 'Delhi', state: 'Delhi', price: 2780, change: -1.5, trend: 'down', unit: 'per quintal', date: '2025-01-15' },
  { crop: 'Groundnut', city: 'Ahmedabad', state: 'Gujarat', price: 6850, change: 8.7, trend: 'up', unit: 'per quintal', date: '2025-01-15' },
  { crop: 'Groundnut', city: 'Hyderabad', state: 'Telangana', price: 6720, change: 4.3, trend: 'up', unit: 'per quintal', date: '2025-01-15' },
  { crop: 'Sugarcane', city: 'Lucknow', state: 'Uttar Pradesh', price: 385, change: 2.1, trend: 'up', unit: 'per quintal', date: '2025-01-15' },
  { crop: 'Sugarcane', city: 'Pune', state: 'Maharashtra', price: 395, change: 1.8, trend: 'up', unit: 'per quintal', date: '2025-01-15' },
  { crop: 'Corn', city: 'Bangalore', state: 'Karnataka', price: 2150, change: -2.3, trend: 'down', unit: 'per quintal', date: '2025-01-15' },
  { crop: 'Corn', city: 'Indore', state: 'Madhya Pradesh', price: 2080, change: 1.2, trend: 'up', unit: 'per quintal', date: '2025-01-15' }
];

const priceHistory: { [key: string]: PriceHistory[] } = {
  'Paddy': [
    { date: '2025-01-01', price: 2700 },
    { date: '2025-01-05', price: 2750 },
    { date: '2025-01-10', price: 2820 },
    { date: '2025-01-15', price: 2850 }
  ],
  'Groundnut': [
    { date: '2025-01-01', price: 6200 },
    { date: '2025-01-05', price: 6400 },
    { date: '2025-01-10', price: 6650 },
    { date: '2025-01-15', price: 6850 }
  ],
  'Sugarcane': [
    { date: '2025-01-01', price: 375 },
    { date: '2025-01-05', price: 378 },
    { date: '2025-01-10', price: 382 },
    { date: '2025-01-15', price: 385 }
  ],
  'Corn': [
    { date: '2025-01-01', price: 2200 },
    { date: '2025-01-05', price: 2180 },
    { date: '2025-01-10', price: 2160 },
    { date: '2025-01-15', price: 2150 }
  ]
};

interface Props {
  language: 'en' | 'hi' | 'ta' | 'te';
}

export default function MarketAnalysis({ language }: Props) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCrop, setSelectedCrop] = useState('Paddy');
  const [filteredData, setFilteredData] = useState(marketData);

  useEffect(() => {
    const filtered = marketData.filter(item => 
      item.crop.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.state.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredData(filtered);
  }, [searchTerm]);

  const crops = [...new Set(marketData.map(item => item.crop))];

  return (
    <div className="space-y-8">
      {/* Header with Search */}
      <div className="bg-white/90 backdrop-blur-md rounded-3xl p-8 shadow-xl border border-white/30">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2 flex items-center">
              <TrendingUp className="w-8 h-8 mr-3 text-blue-600" />
              Market Price Analysis
            </h1>
            <p className="text-gray-600">Real-time crop prices across Indian markets</p>
          </div>
          
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search crop, city, or state..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-3 w-full md:w-80 bg-white/50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Price Chart */}
        <div className="lg:col-span-2">
          <div className="bg-white/90 backdrop-blur-md rounded-3xl p-8 shadow-xl border border-white/30">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-800 flex items-center">
                <BarChart3 className="w-6 h-6 mr-2 text-purple-600" />
                Price Trend
              </h2>
              <select
                value={selectedCrop}
                onChange={(e) => setSelectedCrop(e.target.value)}
                className="bg-white/50 border border-gray-200 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                {crops.map(crop => (
                  <option key={crop} value={crop}>{crop}</option>
                ))}
              </select>
            </div>
            
            {/* Simple Chart Visualization */}
            <div className="h-64 flex items-end space-x-2">
              {priceHistory[selectedCrop]?.map((point, index) => (
                <div key={index} className="flex-1 flex flex-col items-center">
                  <div
                    className="bg-gradient-to-t from-purple-500 to-purple-300 rounded-t-lg w-full transition-all duration-500"
                    style={{ height: `${(point.price / Math.max(...priceHistory[selectedCrop].map(p => p.price))) * 200}px` }}
                  ></div>
                  <div className="text-xs text-gray-600 mt-2 text-center">
                    <div className="font-semibold">₹{point.price}</div>
                    <div>{new Date(point.date).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Market Summary */}
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-green-50 to-emerald-100 rounded-2xl p-6 border border-green-200">
            <h3 className="text-lg font-bold text-green-800 mb-4">Top Gainers</h3>
            {filteredData
              .filter(item => item.trend === 'up')
              .sort((a, b) => b.change - a.change)
              .slice(0, 3)
              .map((item, index) => (
                <div key={index} className="flex items-center justify-between py-2 border-b border-green-200 last:border-b-0">
                  <div>
                    <p className="font-semibold text-green-800">{item.crop}</p>
                    <p className="text-xs text-green-600">{item.city}</p>
                  </div>
                  <div className="flex items-center space-x-1 text-green-700">
                    <ArrowUp className="w-4 h-4" />
                    <span className="font-bold">+{item.change}%</span>
                  </div>
                </div>
              ))}
          </div>

          <div className="bg-gradient-to-br from-red-50 to-rose-100 rounded-2xl p-6 border border-red-200">
            <h3 className="text-lg font-bold text-red-800 mb-4">Top Decliners</h3>
            {filteredData
              .filter(item => item.trend === 'down')
              .sort((a, b) => a.change - b.change)
              .slice(0, 3)
              .map((item, index) => (
                <div key={index} className="flex items-center justify-between py-2 border-b border-red-200 last:border-b-0">
                  <div>
                    <p className="font-semibold text-red-800">{item.crop}</p>
                    <p className="text-xs text-red-600">{item.city}</p>
                  </div>
                  <div className="flex items-center space-x-1 text-red-700">
                    <ArrowDown className="w-4 h-4" />
                    <span className="font-bold">{item.change}%</span>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>

      {/* Price Table */}
      <div className="bg-white/90 backdrop-blur-md rounded-3xl shadow-xl border border-white/30 overflow-hidden">
        <div className="p-6 border-b border-gray-200/50">
          <h2 className="text-2xl font-bold text-gray-800">Current Market Prices</h2>
          <p className="text-gray-600 mt-1">Updated {new Date().toLocaleDateString('en-IN')}</p>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50/50">
              <tr>
                <th className="text-left p-4 font-semibold text-gray-700">Crop</th>
                <th className="text-left p-4 font-semibold text-gray-700">Location</th>
                <th className="text-right p-4 font-semibold text-gray-700">Price</th>
                <th className="text-right p-4 font-semibold text-gray-700">Change</th>
                <th className="text-center p-4 font-semibold text-gray-700">Trend</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map((item, index) => (
                <tr key={index} className="border-t border-gray-200/30 hover:bg-gray-50/30 transition-colors">
                  <td className="p-4">
                    <div className="font-semibold text-gray-800">{item.crop}</div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center space-x-1 text-gray-600">
                      <MapPin className="w-4 h-4" />
                      <span>{item.city}, {item.state}</span>
                    </div>
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end space-x-1">
                      <IndianRupee className="w-4 h-4 text-gray-500" />
                      <span className="font-bold text-gray-800">{item.price.toLocaleString('en-IN')}</span>
                      <span className="text-sm text-gray-500">/{item.unit}</span>
                    </div>
                  </td>
                  <td className="p-4 text-right">
                    <span className={`font-semibold ${item.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {item.change >= 0 ? '+' : ''}{item.change}%
                    </span>
                  </td>
                  <td className="p-4 text-center">
                    {item.trend === 'up' && <ArrowUp className="w-5 h-5 text-green-500 mx-auto" />}
                    {item.trend === 'down' && <ArrowDown className="w-5 h-5 text-red-500 mx-auto" />}
                    {item.trend === 'stable' && <div className="w-5 h-1 bg-gray-400 mx-auto rounded"></div>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}