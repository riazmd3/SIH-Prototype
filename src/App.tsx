import React, { useState } from 'react';
import { 
  Sprout, 
  TrendingUp, 
  Cloud, 
  MessageSquare, 
  Leaf,
  Search,
  MapPin,
  Calendar,
  Droplets,
  Sun,
  CloudRain,
  BarChart3,
  Languages,
  Camera,
  CreditCard
} from 'lucide-react';
import CropDetails from './components/CropDetails';
import MarketAnalysis from './components/MarketAnalysis';
import WeatherPrediction from './components/WeatherPrediction';
import AIAssistant from './components/AIAssistant';
import PlantDisease from './components/PlantDisease';
import LoanManagement from './components/LoanManagement';

type Language = 'en' | 'hi' | 'ta' | 'te';
type ActiveTab = 'crops' | 'market' | 'weather' | 'ai' | 'disease' | 'loans';

const translations = {
  en: {
    title: 'GREEN MIND',
    subtitle: 'Smart Farming Dashboard',
    crops: 'Crop Details',
    market: 'Market Analysis',
    weather: 'Weather Forecast',
    ai: 'AI Assistant',
    disease: 'Disease Detection',
    loans: 'Agricultural Loans'
  },
  hi: {
    title: 'ग्रीन माइंड',
    subtitle: 'स्मार्ट फार्मिंग डैशबोर्ड',
    crops: 'फसल विवरण',
    market: 'बाजार विश्लेषण',
    weather: 'मौसम पूर्वानुमान',
    ai: 'AI सहायक',
    disease: 'रोग पहचान',
    loans: 'कृषि ऋण'
  },
  ta: {
    title: 'பசுமை மனம்',
    subtitle: 'ஸ்மார்ட் விவசாய டாஷ்போர்டு',
    crops: 'பயிர் விவரங்கள்',
    market: 'சந்தை பகுப்பாய்வு',
    weather: 'வானிலை முன்னறிவிப்பு',
    ai: 'AI உதவியாளர்',
    disease: 'நோய் கண்டறிதல்',
    loans: 'விவசாய கடன்கள்'
  },
  te: {
    title: 'గ్రీన్ మైండ్',
    subtitle: 'స్మార్ట్ వ్యవసాయ డ్యాష్‌బోర్డ్',
    crops: 'పంట వివరాలు',
    market: 'మార్కెట్ విశ్లేషణ',
    weather: 'వాతావరణ అంచనా',
    ai: 'AI సహాయకుడు',
    disease: 'వ్యాధి గుర్తింపు',
    loans: 'వ్యవసాయ రుణాలు'
  }
};

function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('crops');
  const [language, setLanguage] = useState<Language>('en');
  
  const t = translations[language];

  const tabs = [
    { id: 'crops' as ActiveTab, name: t.crops, icon: Sprout, color: 'from-green-500 to-emerald-600' },
    { id: 'market' as ActiveTab, name: t.market, icon: TrendingUp, color: 'from-blue-500 to-cyan-600' },
    { id: 'weather' as ActiveTab, name: t.weather, icon: Cloud, color: 'from-purple-500 to-indigo-600' },
    { id: 'ai' as ActiveTab, name: t.ai, icon: MessageSquare, color: 'from-orange-500 to-red-600' },
    { id: 'disease' as ActiveTab, name: t.disease, icon: Leaf, color: 'from-pink-500 to-rose-600' },
    { id: 'loans' as ActiveTab, name: t.loans, icon: CreditCard, color: 'from-indigo-500 to-purple-600' }
  ];

  const languages = [
    { code: 'en' as Language, name: 'English' },
    { code: 'hi' as Language, name: 'हिंदी' },
    { code: 'ta' as Language, name: 'தமிழ்' },
    { code: 'te' as Language, name: 'తెలుగు' }
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'crops':
        return <CropDetails language={language} />;
      case 'market':
        return <MarketAnalysis language={language} />;
      case 'weather':
        return <WeatherPrediction language={language} />;
      case 'ai':
        return <AIAssistant language={language} />;
      case 'disease':
        return <PlantDisease language={language} />;
      case 'loans':
        return <LoanManagement language={language} />;
      default:
        return <CropDetails language={language} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-gray-200/50 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center">
                <Sprout className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-700 bg-clip-text text-transparent">
                  {t.title}
                </h1>
                <p className="text-sm text-gray-600">{t.subtitle}</p>
              </div>
            </div>
            
            {/* Language Selector */}
            <div className="flex items-center space-x-2">
              <Languages className="w-4 h-4 text-gray-500" />
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as Language)}
                className="bg-white/50 border border-gray-200 rounded-lg px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                {languages.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className="bg-white/60 backdrop-blur-sm border-b border-gray-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-1 py-4 overflow-x-auto">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`
                    flex items-center space-x-2 px-6 py-3 rounded-xl font-medium transition-all duration-200 whitespace-nowrap
                    ${activeTab === tab.id
                      ? `bg-gradient-to-r ${tab.color} text-white shadow-lg scale-105`
                      : 'text-gray-600 hover:text-gray-800 hover:bg-white/50'
                    }
                  `}
                >
                  <Icon className="w-5 h-5" />
                  <span>{tab.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderContent()}
      </main>

      {/* Footer */}
      <footer className="bg-white/80 backdrop-blur-md border-t border-gray-200/50 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center text-gray-600">
            <p>&copy; 2025 GREEN MIND. Empowering farmers with smart technology.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;