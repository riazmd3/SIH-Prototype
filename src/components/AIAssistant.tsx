import React, { useState } from 'react';
import { 
  MessageSquare, 
  Send, 
  User, 
  Bot,
  Lightbulb,
  Leaf,
  TrendingUp,
  Cloud,
  AlertCircle
} from 'lucide-react';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

interface Props {
  language: 'en' | 'hi' | 'ta' | 'te';
}

const predefinedQuestions = [
  "What is the best time to plant paddy?",
  "How to increase crop yield?",
  "What are common plant diseases?",
  "Market price trends for groundnut",
  "Weather impact on sugarcane",
  "Organic farming techniques"
];

const botResponses = {
  "what is the best time to plant paddy": "The best time to plant paddy is during the monsoon season, typically from June to July in most parts of India. This timing ensures adequate water supply and favorable growing conditions. The crop usually takes 120-140 days to mature.",
  
  "how to increase crop yield": "To increase crop yield, focus on: 1) Use high-quality seeds, 2) Proper soil preparation and fertilization, 3) Timely irrigation and water management, 4) Integrated pest management, 5) Regular monitoring and crop rotation, 6) Use of organic matter and compost.",
  
  "what are common plant diseases": "Common plant diseases include: 1) Bacterial blight in rice, 2) Leaf spot in groundnut, 3) Red rot in sugarcane, 4) Downy mildew in corn. Prevention includes proper crop rotation, resistant varieties, and timely application of fungicides.",
  
  "market price trends": "Current market trends show paddy prices averaging ₹2,850/quintal, groundnut at ₹6,850/quintal, and corn at ₹2,150/quintal. Prices vary by region and quality. Monitor our Market Analysis tab for real-time updates.",
  
  "weather impact": "Weather significantly affects crop growth. Excessive rain can cause waterlogging, while drought stress reduces yield. Temperature fluctuations during flowering can affect pollination. Use our Weather Prediction feature to plan farming activities.",
  
  "organic farming": "Organic farming techniques include: 1) Use of organic fertilizers and compost, 2) Biological pest control, 3) Crop rotation and intercropping, 4) Green manuring, 5) Avoiding synthetic chemicals, 6) Maintaining soil health through natural methods."
};

export default function AIAssistant({ language }: Props) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hello! I'm your AI farming assistant. I can help you with crop management, weather insights, market trends, and agricultural best practices. How can I assist you today?",
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');

  const handleSendMessage = () => {
    if (inputMessage.trim()) {
      const userMessage: Message = {
        id: Date.now().toString(),
        text: inputMessage,
        sender: 'user',
        timestamp: new Date()
      };

      setMessages(prev => [...prev, userMessage]);

      // Generate bot response
      setTimeout(() => {
        const botMessage: Message = {
          id: (Date.now() + 1).toString(),
          text: generateBotResponse(inputMessage.toLowerCase()),
          sender: 'bot',
          timestamp: new Date()
        };
        setMessages(prev => [...prev, botMessage]);
      }, 1000);

      setInputMessage('');
    }
  };

  const generateBotResponse = (userInput: string): string => {
    // Simple keyword matching for demo
    for (const [key, response] of Object.entries(botResponses)) {
      if (userInput.includes(key.toLowerCase())) {
        return response;
      }
    }

    // Default responses based on keywords
    if (userInput.includes('price') || userInput.includes('market')) {
      return "For current market prices, please check our Market Analysis section. Prices vary by location and quality. I recommend monitoring prices regularly to make informed selling decisions.";
    }
    
    if (userInput.includes('weather') || userInput.includes('rain')) {
      return "Check our Weather Prediction section for detailed forecasts. Weather plays a crucial role in farming decisions. Plan your activities based on the 7-day forecast available in the app.";
    }
    
    if (userInput.includes('disease') || userInput.includes('pest')) {
      return "For plant disease identification, use our Plant Disease Detection feature. Upload a photo of the affected plant, and I'll help identify the issue and suggest remedies.";
    }

    // Generic helpful response
    return "I understand you're looking for farming advice. I can help with crop management, pest control, weather planning, market insights, and general agricultural practices. Could you be more specific about what you'd like to know?";
  };

  const handleQuestionClick = (question: string) => {
    setInputMessage(question);
    handleSendMessage();
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-400 to-red-500 rounded-3xl p-8 text-white shadow-xl">
        <div className="flex items-center space-x-4 mb-4">
          <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
            <Bot className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">AI Farming Assistant</h1>
            <p className="text-orange-100">Get expert advice on crops, weather, and farming techniques</p>
          </div>
        </div>
      </div>

      {/* Predefined Questions */}
      <div className="bg-white/90 backdrop-blur-md rounded-3xl p-6 shadow-lg border border-white/30">
        <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
          <Lightbulb className="w-5 h-5 mr-2 text-yellow-500" />
          Quick Questions
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {predefinedQuestions.map((question, index) => (
            <button
              key={index}
              onClick={() => handleQuestionClick(question)}
              className="text-left p-3 bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-lg hover:from-blue-100 hover:to-purple-100 transition-all text-sm text-gray-700 hover:text-gray-800"
            >
              {question}
            </button>
          ))}
        </div>
      </div>

      {/* Chat Interface */}
      <div className="bg-white/90 backdrop-blur-md rounded-3xl shadow-xl border border-white/30 overflow-hidden">
        {/* Chat Messages */}
        <div className="h-96 overflow-y-auto p-6 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex items-start space-x-3 ${
                message.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''
              }`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                message.sender === 'user' 
                  ? 'bg-blue-500 text-white' 
                  : 'bg-green-500 text-white'
              }`}>
                {message.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>
              <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${
                message.sender === 'user'
                  ? 'bg-blue-500 text-white ml-auto'
                  : 'bg-gray-100 text-gray-800'
              }`}>
                <p className="text-sm">{message.text}</p>
                <p className={`text-xs mt-1 ${
                  message.sender === 'user' ? 'text-blue-100' : 'text-gray-500'
                }`}>
                  {message.timestamp.toLocaleTimeString('en-IN', { 
                    hour: '2-digit', 
                    minute: '2-digit' 
                  })}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Input Area */}
        <div className="border-t border-gray-200/50 p-4">
          <div className="flex space-x-3">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Ask me about farming, crops, weather, or market prices..."
              className="flex-1 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
            />
            <button
              onClick={handleSendMessage}
              disabled={!inputMessage.trim()}
              className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl hover:from-blue-600 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Feature Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-green-50 to-emerald-100 rounded-2xl p-4 border border-green-200">
          <Leaf className="w-8 h-8 text-green-600 mb-3" />
          <h4 className="font-bold text-green-800">Crop Guidance</h4>
          <p className="text-sm text-green-700">Expert advice on planting, care, and harvesting</p>
        </div>
        
        <div className="bg-gradient-to-br from-blue-50 to-cyan-100 rounded-2xl p-4 border border-blue-200">
          <TrendingUp className="w-8 h-8 text-blue-600 mb-3" />
          <h4 className="font-bold text-blue-800">Market Insights</h4>
          <p className="text-sm text-blue-700">Price trends and selling recommendations</p>
        </div>
        
        <div className="bg-gradient-to-br from-purple-50 to-indigo-100 rounded-2xl p-4 border border-purple-200">
          <Cloud className="w-8 h-8 text-purple-600 mb-3" />
          <h4 className="font-bold text-purple-800">Weather Help</h4>
          <p className="text-sm text-purple-700">Weather-based farming decisions</p>
        </div>
        
        <div className="bg-gradient-to-br from-orange-50 to-red-100 rounded-2xl p-4 border border-orange-200">
          <AlertCircle className="w-8 h-8 text-orange-600 mb-3" />
          <h4 className="font-bold text-orange-800">Problem Solving</h4>
          <p className="text-sm text-orange-700">Pest control and disease management</p>
        </div>
      </div>
    </div>
  );
}