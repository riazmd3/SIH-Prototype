import React, { useState } from 'react';
import { 
  Sprout, 
  Calendar, 
  Droplets, 
  Sun, 
  Thermometer,
  MapPin,
  Clock
} from 'lucide-react';

interface Crop {
  id: string;
  name: string;
  hindi: string;
  tamil: string;
  telugu: string;
  plantingPeriod: string;
  harvestPeriod: string;
  duration: string;
  wateringSchedule: {
    week: number;
    frequency: string;
    amount: string;
    notes: string;
  }[];
  soilType: string;
  temperature: string;
  rainfall: string;
  image: string;
}

const cropData: Crop[] = [
  {
    id: 'paddy',
    name: 'Paddy (Rice)',
    hindi: 'धान',
    tamil: 'நெல்',
    telugu: 'వరి',
    plantingPeriod: 'June - July',
    harvestPeriod: 'October - November',
    duration: '120-140 days',
    soilType: 'Clay loam, well-drained',
    temperature: '20-35°C',
    rainfall: '1000-2000mm',
    image: '/api/placeholder/400/300',
    wateringSchedule: [
      { week: 1, frequency: 'Daily', amount: '2-3 inches', notes: 'Maintain standing water' },
      { week: 2, frequency: 'Daily', amount: '2-3 inches', notes: 'Transplanting stage' },
      { week: 3, frequency: 'Daily', amount: '2-3 inches', notes: 'Establishment phase' },
      { week: 4, frequency: 'Daily', amount: '2-3 inches', notes: 'Tillering stage' },
      { week: 8, frequency: 'Daily', amount: '4-5 inches', notes: 'Maximum tillering' },
      { week: 12, frequency: '2-3 times/week', amount: '3-4 inches', notes: 'Flowering stage' },
      { week: 16, frequency: 'Alternate days', amount: '2-3 inches', notes: 'Grain filling' },
      { week: 18, frequency: 'Stop watering', amount: '0', notes: 'Pre-harvest drying' }
    ]
  },
  {
    id: 'groundnut',
    name: 'Groundnut',
    hindi: 'मूंगफली',
    tamil: 'நிலக்கடலை',
    telugu: 'వేరుశెనగ',
    plantingPeriod: 'May - June',
    harvestPeriod: 'September - October',
    duration: '110-120 days',
    soilType: 'Sandy loam',
    temperature: '25-30°C',
    rainfall: '500-750mm',
    image: '/api/placeholder/400/300',
    wateringSchedule: [
      { week: 1, frequency: '2-3 times/week', amount: '1 inch', notes: 'Germination stage' },
      { week: 2, frequency: '2-3 times/week', amount: '1 inch', notes: 'Seedling development' },
      { week: 4, frequency: '2 times/week', amount: '1.5 inches', notes: 'Vegetative growth' },
      { week: 6, frequency: '2 times/week', amount: '1.5 inches', notes: 'Flowering begins' },
      { week: 8, frequency: '3 times/week', amount: '2 inches', notes: 'Peak flowering' },
      { week: 10, frequency: '2 times/week', amount: '1.5 inches', notes: 'Pod development' },
      { week: 14, frequency: 'Once/week', amount: '1 inch', notes: 'Pod filling' },
      { week: 16, frequency: 'Stop watering', amount: '0', notes: 'Pre-harvest' }
    ]
  },
  {
    id: 'sugarcane',
    name: 'Sugarcane',
    hindi: 'गन्ना',
    tamil: 'கரும்பு',
    telugu: 'చెరకు',
    plantingPeriod: 'February - March',
    harvestPeriod: 'December - February',
    duration: '300-365 days',
    soilType: 'Deep fertile loam',
    temperature: '21-27°C',
    rainfall: '750-1250mm',
    image: '/api/placeholder/400/300',
    wateringSchedule: [
      { week: 2, frequency: '2 times/week', amount: '2 inches', notes: 'Germination phase' },
      { week: 4, frequency: '2 times/week', amount: '2.5 inches', notes: 'Tillering stage' },
      { week: 12, frequency: '3 times/week', amount: '3 inches', notes: 'Grand growth period' },
      { week: 24, frequency: '3 times/week', amount: '3.5 inches', notes: 'Peak growth' },
      { week: 36, frequency: '2 times/week', amount: '2.5 inches', notes: 'Maturation begins' },
      { week: 44, frequency: 'Once/week', amount: '2 inches', notes: 'Sugar accumulation' },
      { week: 48, frequency: 'Stop watering', amount: '0', notes: 'Pre-harvest ripening' }
    ]
  },
  {
    id: 'corn',
    name: 'Corn (Maize)',
    hindi: 'मक्का',
    tamil: 'மக்காச்சோளம்',
    telugu: 'మొక్కజొన్న',
    plantingPeriod: 'June - July',
    harvestPeriod: 'September - October',
    duration: '90-110 days',
    soilType: 'Well-drained loamy',
    temperature: '21-27°C',
    rainfall: '500-750mm',
    image: '/api/placeholder/400/300',
    wateringSchedule: [
      { week: 1, frequency: '3 times/week', amount: '1 inch', notes: 'Seed germination' },
      { week: 2, frequency: '2 times/week', amount: '1 inch', notes: 'Emergence stage' },
      { week: 4, frequency: '2 times/week', amount: '1.5 inches', notes: 'Vegetative growth' },
      { week: 6, frequency: '3 times/week', amount: '2 inches', notes: 'Rapid growth phase' },
      { week: 8, frequency: '3 times/week', amount: '2.5 inches', notes: 'Tasseling stage' },
      { week: 10, frequency: '3 times/week', amount: '2.5 inches', notes: 'Silking & pollination' },
      { week: 12, frequency: '2 times/week', amount: '2 inches', notes: 'Grain filling' },
      { week: 14, frequency: 'Once/week', amount: '1 inch', notes: 'Maturity phase' }
    ]
  }
];

interface Props {
  language: 'en' | 'hi' | 'ta' | 'te';
}

export default function CropDetails({ language }: Props) {
  const [selectedCrop, setSelectedCrop] = useState<Crop | null>(null);

  const getCropName = (crop: Crop) => {
    switch (language) {
      case 'hi': return crop.hindi;
      case 'ta': return crop.tamil;
      case 'te': return crop.telugu;
      default: return crop.name;
    }
  };

  return (
    <div className="space-y-8">
      {/* Crop Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cropData.map((crop) => (
          <div
            key={crop.id}
            onClick={() => setSelectedCrop(crop)}
            className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer border border-white/20 hover:scale-105 group"
          >
            <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-emerald-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Sprout className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">{getCropName(crop)}</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4" />
                <span>{crop.duration}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Sun className="w-4 h-4" />
                <span>{crop.temperature}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Selected Crop Details */}
      {selectedCrop && (
        <div className="bg-white/90 backdrop-blur-md rounded-3xl p-8 shadow-xl border border-white/30">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-2">
                {getCropName(selectedCrop)}
              </h2>
              <p className="text-gray-600">Complete growing guide and watering schedule</p>
            </div>
            <button
              onClick={() => setSelectedCrop(null)}
              className="text-gray-500 hover:text-gray-700 text-2xl"
            >
              ×
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Basic Info */}
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-green-50 to-emerald-100 rounded-2xl p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                  <Calendar className="w-5 h-5 mr-2 text-green-600" />
                  Growing Period
                </h3>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Planting</p>
                    <p className="text-lg font-semibold text-green-700">{selectedCrop.plantingPeriod}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600">Harvest</p>
                    <p className="text-lg font-semibold text-green-700">{selectedCrop.harvestPeriod}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600">Duration</p>
                    <p className="text-lg font-semibold text-green-700">{selectedCrop.duration}</p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-cyan-100 rounded-2xl p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                  <Thermometer className="w-5 h-5 mr-2 text-blue-600" />
                  Growing Conditions
                </h3>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Soil Type</p>
                    <p className="text-base font-semibold text-blue-700">{selectedCrop.soilType}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600">Temperature</p>
                    <p className="text-base font-semibold text-blue-700">{selectedCrop.temperature}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600">Rainfall</p>
                    <p className="text-base font-semibold text-blue-700">{selectedCrop.rainfall}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Watering Schedule */}
            <div className="lg:col-span-2">
              <div className="bg-gradient-to-br from-purple-50 to-indigo-100 rounded-2xl p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
                  <Droplets className="w-5 h-5 mr-2 text-purple-600" />
                  Weekly Watering Schedule
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {selectedCrop.wateringSchedule.map((schedule, index) => (
                    <div
                      key={index}
                      className="bg-white/60 backdrop-blur-sm rounded-xl p-4 border border-white/30"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-2">
                          <Clock className="w-4 h-4 text-purple-600" />
                          <span className="font-bold text-purple-800">Week {schedule.week}</span>
                        </div>
                        <span className="text-sm font-medium text-gray-600">{schedule.amount}</span>
                      </div>
                      <p className="text-sm font-medium text-gray-700 mb-1">{schedule.frequency}</p>
                      <p className="text-xs text-gray-600">{schedule.notes}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}