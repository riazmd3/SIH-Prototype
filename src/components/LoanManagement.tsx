import React, { useState } from 'react';
import { 
  CreditCard, 
  Calculator, 
  AlertTriangle, 
  CheckCircle,
  IndianRupee,
  Calendar,
  FileText,
  Shield,
  TrendingDown,
  Users,
  Building,
  Percent,
  Clock,
  Info,
  DollarSign,
  Target,
  Award
} from 'lucide-react';

interface LoanScheme {
  id: string;
  name: string;
  provider: string;
  maxAmount: number;
  interestRate: { min: number; max: number };
  tenure: { min: number; max: number };
  purpose: string[];
  eligibility: string[];
  documents: string[];
  features: string[];
  risks: string[];
}

interface EligibilityCheck {
  landSize: number;
  annualIncome: number;
  creditScore: number;
  farmingExperience: number;
  hasCollateral: boolean;
}

const loanSchemes: LoanScheme[] = [
  {
    id: 'kisan-credit-card',
    name: 'Kisan Credit Card (KCC)',
    provider: 'All Nationalized Banks',
    maxAmount: 300000,
    interestRate: { min: 7, max: 9 },
    tenure: { min: 12, max: 60 },
    purpose: ['Crop cultivation', 'Post-harvest expenses', 'Farm maintenance', 'Consumption needs'],
    eligibility: ['Farmers owning cultivable land', 'Tenant farmers', 'Oral lessees', 'Sharecroppers'],
    documents: ['Land records', 'Identity proof', 'Address proof', 'Income certificate'],
    features: ['Flexible repayment', 'Interest subvention', 'Insurance coverage', 'ATM facility'],
    risks: ['Weather dependency', 'Market price fluctuation', 'Crop failure risk', 'Interest rate changes']
  },
  {
    id: 'crop-loan',
    name: 'Crop Loan',
    provider: 'Commercial Banks',
    maxAmount: 1000000,
    interestRate: { min: 8.5, max: 11 },
    tenure: { min: 6, max: 18 },
    purpose: ['Seeds purchase', 'Fertilizers', 'Pesticides', 'Labor costs', 'Irrigation'],
    eligibility: ['Land ownership documents', 'Minimum 1 acre land', 'Good credit history'],
    documents: ['Land documents', 'Crop plan', 'Income proof', 'Bank statements'],
    features: ['Seasonal repayment', 'Collateral-free up to ₹1.6L', 'Quick processing'],
    risks: ['Crop failure', 'Natural disasters', 'Price volatility', 'Input cost inflation']
  },
  {
    id: 'farm-mechanization',
    name: 'Farm Mechanization Loan',
    provider: 'NABARD & Banks',
    maxAmount: 2500000,
    interestRate: { min: 9, max: 12 },
    tenure: { min: 36, max: 84 },
    purpose: ['Tractors', 'Harvesters', 'Irrigation equipment', 'Processing machinery'],
    eligibility: ['Farmers/FPOs', 'Minimum land requirement', 'Technical feasibility'],
    documents: ['Project report', 'Quotations', 'Land documents', 'Financial statements'],
    features: ['Subsidy available', 'Flexible repayment', 'Insurance coverage'],
    risks: ['Technology obsolescence', 'Maintenance costs', 'Utilization risk', 'Market changes']
  },
  {
    id: 'dairy-loan',
    name: 'Dairy Development Loan',
    provider: 'Cooperative Banks',
    maxAmount: 500000,
    interestRate: { min: 8, max: 10.5 },
    tenure: { min: 24, max: 60 },
    purpose: ['Cattle purchase', 'Dairy equipment', 'Shed construction', 'Feed storage'],
    eligibility: ['Dairy farmers', 'SHG members', 'Cooperative society members'],
    documents: ['Veterinary certificate', 'Project cost', 'Income proof', 'Group certificate'],
    features: ['Government subsidy', 'Insurance support', 'Technical guidance'],
    risks: ['Animal health risks', 'Feed cost fluctuation', 'Milk price volatility', 'Disease outbreaks']
  },
  {
    id: 'warehouse-loan',
    name: 'Warehouse Receipt Loan',
    provider: 'Scheduled Banks',
    maxAmount: 750000,
    interestRate: { min: 7.5, max: 9.5 },
    tenure: { min: 3, max: 12 },
    purpose: ['Post-harvest storage', 'Value addition', 'Market timing', 'Quality preservation'],
    eligibility: ['Warehouse receipt holders', 'Registered warehouses', 'Quality commodities'],
    documents: ['Warehouse receipt', 'Quality certificate', 'Insurance documents'],
    features: ['Commodity-backed security', 'Better price realization', 'Reduced handling'],
    risks: ['Storage losses', 'Quality deterioration', 'Price decline', 'Warehouse risks']
  }
];

const riskCategories = [
  {
    category: 'Production Risks',
    icon: TrendingDown,
    color: 'from-red-500 to-red-600',
    risks: [
      { name: 'Weather Dependency', impact: 'High', description: 'Unpredictable weather can destroy crops entirely' },
      { name: 'Pest & Disease', impact: 'Medium', description: 'Can reduce yield by 20-40%' },
      { name: 'Soil Degradation', impact: 'Medium', description: 'Long-term productivity decline' },
      { name: 'Water Scarcity', impact: 'High', description: 'Critical for crop survival and growth' }
    ]
  },
  {
    category: 'Market Risks',
    icon: DollarSign,
    color: 'from-orange-500 to-orange-600',
    risks: [
      { name: 'Price Volatility', impact: 'High', description: 'Commodity prices can fluctuate 30-50%' },
      { name: 'Demand Changes', impact: 'Medium', description: 'Consumer preferences and export demands' },
      { name: 'Supply Chain Issues', impact: 'Medium', description: 'Transportation and storage problems' },
      { name: 'Competition', impact: 'Low', description: 'Local and international market competition' }
    ]
  },
  {
    category: 'Financial Risks',
    icon: CreditCard,
    color: 'from-purple-500 to-purple-600',
    risks: [
      { name: 'Interest Rate Changes', impact: 'Medium', description: 'Floating rates can increase burden' },
      { name: 'Cash Flow Mismatch', impact: 'High', description: 'Income seasonal, expenses continuous' },
      { name: 'Over-leveraging', impact: 'High', description: 'Multiple loans can create debt trap' },
      { name: 'Collateral Risk', impact: 'High', description: 'Land can be seized in default' }
    ]
  },
  {
    category: 'Operational Risks',
    icon: Target,
    color: 'from-blue-500 to-blue-600',
    risks: [
      { name: 'Technology Failure', impact: 'Medium', description: 'Equipment breakdown during critical periods' },
      { name: 'Labor Shortage', impact: 'Medium', description: 'Seasonal labor availability issues' },
      { name: 'Input Quality', impact: 'Medium', description: 'Poor quality seeds, fertilizers affect yield' },
      { name: 'Knowledge Gap', impact: 'Low', description: 'Lack of modern farming techniques' }
    ]
  }
];

interface Props {
  language: 'en' | 'hi' | 'ta' | 'te';
}

export default function LoanManagement({ language }: Props) {
  const [selectedLoan, setSelectedLoan] = useState<LoanScheme | null>(null);
  const [showEligibility, setShowEligibility] = useState(false);
  const [eligibilityData, setEligibilityData] = useState<EligibilityCheck>({
    landSize: 0,
    annualIncome: 0,
    creditScore: 0,
    farmingExperience: 0,
    hasCollateral: false
  });
  const [eligibilityResult, setEligibilityResult] = useState<string | null>(null);

  const calculateEligibility = () => {
    let score = 0;
    let feedback = [];

    // Land size scoring
    if (eligibilityData.landSize >= 5) score += 25;
    else if (eligibilityData.landSize >= 2) score += 20;
    else if (eligibilityData.landSize >= 1) score += 15;
    else feedback.push("Minimum 1 acre land required for most loans");

    // Income scoring
    if (eligibilityData.annualIncome >= 200000) score += 25;
    else if (eligibilityData.annualIncome >= 100000) score += 20;
    else if (eligibilityData.annualIncome >= 50000) score += 15;
    else feedback.push("Higher income improves loan eligibility");

    // Credit score
    if (eligibilityData.creditScore >= 750) score += 25;
    else if (eligibilityData.creditScore >= 650) score += 20;
    else if (eligibilityData.creditScore >= 550) score += 10;
    else feedback.push("Improve credit score for better terms");

    // Experience
    if (eligibilityData.farmingExperience >= 5) score += 15;
    else if (eligibilityData.farmingExperience >= 2) score += 10;
    else feedback.push("More farming experience helps");

    // Collateral
    if (eligibilityData.hasCollateral) score += 10;

    let result = "";
    if (score >= 80) result = "Excellent - Eligible for all loan schemes with best rates";
    else if (score >= 60) result = "Good - Eligible for most schemes with competitive rates";
    else if (score >= 40) result = "Fair - Eligible for basic schemes, may need guarantor";
    else result = "Poor - Limited options, focus on improving eligibility criteria";

    if (feedback.length > 0) {
      result += "\n\nRecommendations:\n• " + feedback.join("\n• ");
    }

    setEligibilityResult(result);
  };

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'High': return 'text-red-600 bg-red-100';
      case 'Medium': return 'text-orange-600 bg-orange-100';
      case 'Low': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-400 to-purple-500 rounded-3xl p-8 text-white shadow-xl">
        <div className="flex items-center space-x-4 mb-4">
          <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
            <CreditCard className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Agricultural Loan Management</h1>
            <p className="text-indigo-100">Comprehensive loan schemes, eligibility checker, and risk analysis for farmers</p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <button
          onClick={() => setShowEligibility(true)}
          className="bg-white/90 backdrop-blur-md rounded-2xl p-6 shadow-lg border border-white/30 hover:shadow-xl transition-all group"
        >
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
              <Calculator className="w-6 h-6 text-white" />
            </div>
            <div className="text-left">
              <h3 className="text-lg font-bold text-gray-800">Eligibility Check</h3>
              <p className="text-sm text-gray-600">Check your loan eligibility</p>
            </div>
          </div>
        </button>

        <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 shadow-lg border border-white/30">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl flex items-center justify-center">
              <Award className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-800">₹50L+</h3>
              <p className="text-sm text-gray-600">Total loans available</p>
            </div>
          </div>
        </div>

        <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 shadow-lg border border-white/30">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-xl flex items-center justify-center">
              <Percent className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-800">7% - 12%</h3>
              <p className="text-sm text-gray-600">Interest rate range</p>
            </div>
          </div>
        </div>
      </div>

      {/* Loan Schemes */}
      <div className="bg-white/90 backdrop-blur-md rounded-3xl p-8 shadow-xl border border-white/30">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
          <Building className="w-6 h-6 mr-2 text-indigo-600" />
          Available Loan Schemes
        </h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {loanSchemes.map((loan) => (
            <div
              key={loan.id}
              onClick={() => setSelectedLoan(loan)}
              className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-6 border border-gray-200 hover:shadow-lg transition-all cursor-pointer group hover:scale-105"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-bold text-gray-800 group-hover:text-indigo-600 transition-colors">
                    {loan.name}
                  </h3>
                  <p className="text-sm text-gray-600">{loan.provider}</p>
                </div>
                <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
                  <CreditCard className="w-5 h-5 text-indigo-600" />
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Max Amount</span>
                  <span className="font-bold text-green-600">₹{(loan.maxAmount / 100000).toFixed(1)}L</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Interest Rate</span>
                  <span className="font-bold text-blue-600">{loan.interestRate.min}% - {loan.interestRate.max}%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Tenure</span>
                  <span className="font-bold text-purple-600">{loan.tenure.min}-{loan.tenure.max} months</span>
                </div>
              </div>
              
              <div className="mt-4 pt-4 border-t border-gray-200">
                <p className="text-xs text-gray-500 line-clamp-2">{loan.purpose.slice(0, 2).join(', ')}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Risk Analysis */}
      <div className="bg-white/90 backdrop-blur-md rounded-3xl p-8 shadow-xl border border-white/30">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
          <AlertTriangle className="w-6 h-6 mr-2 text-red-600" />
          Agricultural Loan Risk Analysis
        </h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {riskCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <div key={index} className="space-y-4">
                <div className={`bg-gradient-to-r ${category.color} rounded-2xl p-4 text-white`}>
                  <div className="flex items-center space-x-3">
                    <Icon className="w-6 h-6" />
                    <h3 className="text-xl font-bold">{category.category}</h3>
                  </div>
                </div>
                
                <div className="space-y-3">
                  {category.risks.map((risk, riskIndex) => (
                    <div key={riskIndex} className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-semibold text-gray-800">{risk.name}</h4>
                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getImpactColor(risk.impact)}`}>
                          {risk.impact}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600">{risk.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
        
        {/* Risk Mitigation Tips */}
        <div className="mt-8 bg-gradient-to-br from-blue-50 to-cyan-100 rounded-2xl p-6 border border-blue-200">
          <h3 className="text-lg font-bold text-blue-800 mb-4 flex items-center">
            <Shield className="w-5 h-5 mr-2" />
            Risk Mitigation Strategies
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <h4 className="font-semibold text-blue-700">Financial Protection</h4>
              <ul className="text-sm text-blue-600 space-y-1">
                <li>• Maintain emergency fund (3-6 months expenses)</li>
                <li>• Diversify income sources</li>
                <li>• Take crop insurance coverage</li>
                <li>• Avoid over-leveraging</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold text-blue-700">Operational Safety</h4>
              <ul className="text-sm text-blue-600 space-y-1">
                <li>• Use weather forecasting tools</li>
                <li>• Implement integrated pest management</li>
                <li>• Maintain equipment properly</li>
                <li>• Keep updated market information</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Eligibility Checker Modal */}
      {showEligibility && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Loan Eligibility Checker</h2>
              <button
                onClick={() => setShowEligibility(false)}
                className="text-gray-500 hover:text-gray-700 text-2xl"
              >
                ×
              </button>
            </div>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Land Size (in acres)</label>
                <input
                  type="number"
                  value={eligibilityData.landSize}
                  onChange={(e) => setEligibilityData({...eligibilityData, landSize: Number(e.target.value)})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="Enter land size"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Annual Income (₹)</label>
                <input
                  type="number"
                  value={eligibilityData.annualIncome}
                  onChange={(e) => setEligibilityData({...eligibilityData, annualIncome: Number(e.target.value)})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="Enter annual income"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Credit Score</label>
                <input
                  type="number"
                  value={eligibilityData.creditScore}
                  onChange={(e) => setEligibilityData({...eligibilityData, creditScore: Number(e.target.value)})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="Enter credit score (300-850)"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Farming Experience (years)</label>
                <input
                  type="number"
                  value={eligibilityData.farmingExperience}
                  onChange={(e) => setEligibilityData({...eligibilityData, farmingExperience: Number(e.target.value)})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="Years of farming experience"
                />
              </div>
              
              <div className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  id="collateral"
                  checked={eligibilityData.hasCollateral}
                  onChange={(e) => setEligibilityData({...eligibilityData, hasCollateral: e.target.checked})}
                  className="w-5 h-5 text-indigo-600 rounded focus:ring-indigo-500"
                />
                <label htmlFor="collateral" className="text-sm font-medium text-gray-700">
                  I have additional collateral (property, gold, etc.)
                </label>
              </div>
              
              <button
                onClick={calculateEligibility}
                className="w-full py-4 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl font-semibold hover:from-indigo-600 hover:to-purple-700 transition-all"
              >
                Check Eligibility
              </button>
              
              {eligibilityResult && (
                <div className="bg-gradient-to-br from-green-50 to-emerald-100 rounded-2xl p-6 border border-green-200">
                  <h3 className="text-lg font-bold text-green-800 mb-3 flex items-center">
                    <CheckCircle className="w-5 h-5 mr-2" />
                    Eligibility Result
                  </h3>
                  <pre className="text-sm text-green-700 whitespace-pre-wrap">{eligibilityResult}</pre>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Selected Loan Details Modal */}
      {selectedLoan && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-800">{selectedLoan.name}</h2>
              <button
                onClick={() => setSelectedLoan(null)}
                className="text-gray-500 hover:text-gray-700 text-2xl"
              >
                ×
              </button>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Loan Details */}
              <div className="space-y-6">
                <div className="bg-gradient-to-br from-indigo-50 to-purple-100 rounded-2xl p-6 border border-indigo-200">
                  <h3 className="text-lg font-bold text-indigo-800 mb-4">Loan Details</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-indigo-600">Provider:</span>
                      <span className="font-semibold text-indigo-800">{selectedLoan.provider}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-indigo-600">Max Amount:</span>
                      <span className="font-semibold text-indigo-800">₹{selectedLoan.maxAmount.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-indigo-600">Interest Rate:</span>
                      <span className="font-semibold text-indigo-800">{selectedLoan.interestRate.min}% - {selectedLoan.interestRate.max}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-indigo-600">Tenure:</span>
                      <span className="font-semibold text-indigo-800">{selectedLoan.tenure.min} - {selectedLoan.tenure.max} months</span>
                    </div>
                  </div>
                </div>
                
                <div className="bg-gradient-to-br from-green-50 to-emerald-100 rounded-2xl p-6 border border-green-200">
                  <h3 className="text-lg font-bold text-green-800 mb-4">Purpose</h3>
                  <ul className="space-y-2">
                    {selectedLoan.purpose.map((purpose, index) => (
                      <li key={index} className="flex items-center space-x-2 text-green-700">
                        <CheckCircle className="w-4 h-4" />
                        <span>{purpose}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="bg-gradient-to-br from-blue-50 to-cyan-100 rounded-2xl p-6 border border-blue-200">
                  <h3 className="text-lg font-bold text-blue-800 mb-4">Features</h3>
                  <ul className="space-y-2">
                    {selectedLoan.features.map((feature, index) => (
                      <li key={index} className="flex items-center space-x-2 text-blue-700">
                        <Award className="w-4 h-4" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              
              {/* Requirements & Risks */}
              <div className="space-y-6">
                <div className="bg-gradient-to-br from-yellow-50 to-orange-100 rounded-2xl p-6 border border-yellow-200">
                  <h3 className="text-lg font-bold text-orange-800 mb-4">Eligibility</h3>
                  <ul className="space-y-2">
                    {selectedLoan.eligibility.map((criteria, index) => (
                      <li key={index} className="flex items-center space-x-2 text-orange-700">
                        <Users className="w-4 h-4" />
                        <span>{criteria}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="bg-gradient-to-br from-purple-50 to-pink-100 rounded-2xl p-6 border border-purple-200">
                  <h3 className="text-lg font-bold text-purple-800 mb-4">Required Documents</h3>
                  <ul className="space-y-2">
                    {selectedLoan.documents.map((doc, index) => (
                      <li key={index} className="flex items-center space-x-2 text-purple-700">
                        <FileText className="w-4 h-4" />
                        <span>{doc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="bg-gradient-to-br from-red-50 to-rose-100 rounded-2xl p-6 border border-red-200">
                  <h3 className="text-lg font-bold text-red-800 mb-4">Associated Risks</h3>
                  <ul className="space-y-2">
                    {selectedLoan.risks.map((risk, index) => (
                      <li key={index} className="flex items-center space-x-2 text-red-700">
                        <AlertTriangle className="w-4 h-4" />
                        <span>{risk}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}