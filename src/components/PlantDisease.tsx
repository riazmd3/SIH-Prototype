import React, { useState, useRef } from 'react';
import { 
  Camera, 
  Upload, 
  AlertCircle, 
  CheckCircle, 
  Leaf,
  Eye,
  Zap,
  Shield,
  FileImage,
  X
} from 'lucide-react';

interface DiseaseResult {
  disease: string;
  confidence: number;
  symptoms: string[];
  causes: string[];
  treatment: string[];
  prevention: string[];
  severity: 'low' | 'medium' | 'high';
}

interface Props {
  language: 'en' | 'hi' | 'ta' | 'te';
}

const sampleDiseases = [
  {
    disease: 'Bacterial Leaf Blight',
    confidence: 92,
    symptoms: ['Yellow streaks along leaf veins', 'Water-soaked lesions', 'Wilting of leaves'],
    causes: ['High humidity', 'Contaminated seeds', 'Poor drainage'],
    treatment: ['Apply Copper oxychloride', 'Remove infected plants', 'Improve drainage'],
    prevention: ['Use disease-free seeds', 'Proper spacing', 'Avoid overhead irrigation'],
    severity: 'high' as const
  },
  {
    disease: 'Leaf Spot Disease',
    confidence: 87,
    symptoms: ['Circular brown spots', 'Yellow halos around spots', 'Premature leaf drop'],
    causes: ['Fungal infection', 'High moisture', 'Poor air circulation'],
    treatment: ['Fungicide spray', 'Remove affected leaves', 'Improve ventilation'],
    prevention: ['Crop rotation', 'Avoid wetting leaves', 'Use resistant varieties'],
    severity: 'medium' as const
  }
];

export default function PlantDisease({ language }: Props) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<DiseaseResult | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage(e.target?.result as string);
        setResult(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const analyzeImage = () => {
    if (!selectedImage) return;
    
    setIsAnalyzing(true);
    
    // Simulate AI analysis
    setTimeout(() => {
      const randomResult = sampleDiseases[Math.floor(Math.random() * sampleDiseases.length)];
      setResult(randomResult);
      setIsAnalyzing(false);
    }, 3000);
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'from-red-500 to-red-600';
      case 'medium': return 'from-yellow-500 to-orange-600';
      case 'low': return 'from-green-500 to-green-600';
      default: return 'from-gray-500 to-gray-600';
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'high': return <AlertCircle className="w-5 h-5" />;
      case 'medium': return <Eye className="w-5 h-5" />;
      case 'low': return <CheckCircle className="w-5 h-5" />;
      default: return <Shield className="w-5 h-5" />;
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-pink-400 to-rose-500 rounded-3xl p-8 text-white shadow-xl">
        <div className="flex items-center space-x-4 mb-4">
          <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
            <Leaf className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Plant Disease Detection</h1>
            <p className="text-pink-100">Upload plant images for instant disease identification and treatment recommendations</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Upload Section */}
        <div className="space-y-6">
          <div className="bg-white/90 backdrop-blur-md rounded-3xl p-8 shadow-xl border border-white/30">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
              <Camera className="w-6 h-6 mr-2 text-pink-600" />
              Upload Plant Image
            </h2>

            {!selectedImage ? (
              <div
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-gray-300 rounded-2xl p-12 text-center cursor-pointer hover:border-pink-400 hover:bg-pink-50/50 transition-all"
              >
                <div className="space-y-4">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto">
                    <Upload className="w-8 h-8 text-gray-400" />
                  </div>
                  <div>
                    <p className="text-lg font-medium text-gray-700">Click to upload plant image</p>
                    <p className="text-sm text-gray-500">JPG, PNG up to 10MB</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="relative">
                  <img
                    src={selectedImage}
                    alt="Uploaded plant"
                    className="w-full h-64 object-cover rounded-2xl"
                  />
                  <button
                    onClick={() => {
                      setSelectedImage(null);
                      setResult(null);
                    }}
                    className="absolute top-3 right-3 w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                
                <button
                  onClick={analyzeImage}
                  disabled={isAnalyzing}
                  className={`w-full py-4 rounded-xl font-semibold transition-all ${
                    isAnalyzing
                      ? 'bg-gray-400 cursor-not-allowed'
                      : 'bg-gradient-to-r from-pink-500 to-rose-600 hover:from-pink-600 hover:to-rose-700 text-white shadow-lg hover:shadow-xl'
                  }`}
                >
                  {isAnalyzing ? (
                    <div className="flex items-center justify-center space-x-2">
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Analyzing Image...</span>
                    </div>
                  ) : (
                    <div className="flex items-center justify-center space-x-2">
                      <Zap className="w-5 h-5" />
                      <span>Analyze Disease</span>
                    </div>
                  )}
                </button>
              </div>
            )}

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />
          </div>

          {/* How it Works */}
          <div className="bg-white/90 backdrop-blur-md rounded-3xl p-6 shadow-lg border border-white/30">
            <h3 className="text-lg font-bold text-gray-800 mb-4">How it Works</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-pink-100 rounded-full flex items-center justify-center">
                  <span className="text-sm font-bold text-pink-600">1</span>
                </div>
                <p className="text-sm text-gray-700">Upload a clear image of the affected plant</p>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-pink-100 rounded-full flex items-center justify-center">
                  <span className="text-sm font-bold text-pink-600">2</span>
                </div>
                <p className="text-sm text-gray-700">AI analyzes the image for disease symptoms</p>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-pink-100 rounded-full flex items-center justify-center">
                  <span className="text-sm font-bold text-pink-600">3</span>
                </div>
                <p className="text-sm text-gray-700">Get instant diagnosis and treatment recommendations</p>
              </div>
            </div>
          </div>
        </div>

        {/* Results Section */}
        <div className="space-y-6">
          {result ? (
            <div className="bg-white/90 backdrop-blur-md rounded-3xl p-8 shadow-xl border border-white/30">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Disease Analysis</h2>
                <div className={`px-4 py-2 rounded-full bg-gradient-to-r ${getSeverityColor(result.severity)} text-white flex items-center space-x-2`}>
                  {getSeverityIcon(result.severity)}
                  <span className="font-semibold capitalize">{result.severity} Risk</span>
                </div>
              </div>

              <div className="space-y-6">
                {/* Disease Name & Confidence */}
                <div className="bg-gradient-to-br from-red-50 to-rose-100 rounded-2xl p-6 border border-red-200">
                  <h3 className="text-xl font-bold text-red-800 mb-2">{result.disease}</h3>
                  <div className="flex items-center space-x-2">
                    <div className="flex-1 bg-red-200 rounded-full h-2">
                      <div
                        className="bg-red-500 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${result.confidence}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-semibold text-red-700">{result.confidence}% confidence</span>
                  </div>
                </div>

                {/* Symptoms */}
                <div className="bg-gradient-to-br from-orange-50 to-yellow-100 rounded-2xl p-6 border border-orange-200">
                  <h4 className="text-lg font-bold text-orange-800 mb-3 flex items-center">
                    <Eye className="w-5 h-5 mr-2" />
                    Symptoms
                  </h4>
                  <ul className="space-y-2">
                    {result.symptoms.map((symptom, index) => (
                      <li key={index} className="flex items-start space-x-2 text-sm text-orange-700">
                        <span className="w-1.5 h-1.5 bg-orange-500 rounded-full mt-2 flex-shrink-0"></span>
                        <span>{symptom}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Treatment */}
                <div className="bg-gradient-to-br from-green-50 to-emerald-100 rounded-2xl p-6 border border-green-200">
                  <h4 className="text-lg font-bold text-green-800 mb-3 flex items-center">
                    <Zap className="w-5 h-5 mr-2" />
                    Treatment
                  </h4>
                  <ul className="space-y-2">
                    {result.treatment.map((treatment, index) => (
                      <li key={index} className="flex items-start space-x-2 text-sm text-green-700">
                        <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span>{treatment}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Prevention */}
                <div className="bg-gradient-to-br from-blue-50 to-cyan-100 rounded-2xl p-6 border border-blue-200">
                  <h4 className="text-lg font-bold text-blue-800 mb-3 flex items-center">
                    <Shield className="w-5 h-5 mr-2" />
                    Prevention
                  </h4>
                  <ul className="space-y-2">
                    {result.prevention.map((prevention, index) => (
                      <li key={index} className="flex items-start space-x-2 text-sm text-blue-700">
                        <Shield className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                        <span>{prevention}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white/90 backdrop-blur-md rounded-3xl p-8 shadow-xl border border-white/30">
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FileImage className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-xl font-semibold text-gray-600 mb-2">No Analysis Yet</h3>
                <p className="text-gray-500">Upload a plant image to get started with disease detection</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Sample Diseases Reference */}
      <div className="bg-white/90 backdrop-blur-md rounded-3xl p-8 shadow-xl border border-white/30">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Common Plant Diseases</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {sampleDiseases.map((disease, index) => (
            <div key={index} className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 border border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-gray-800">{disease.disease}</h3>
                <div className={`px-3 py-1 rounded-full bg-gradient-to-r ${getSeverityColor(disease.severity)} text-white text-sm font-semibold`}>
                  {disease.severity}
                </div>
              </div>
              <p className="text-sm text-gray-600 mb-3">
                <strong>Key symptoms:</strong> {disease.symptoms.slice(0, 2).join(', ')}
              </p>
              <p className="text-sm text-gray-600">
                <strong>Main causes:</strong> {disease.causes.slice(0, 2).join(', ')}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}