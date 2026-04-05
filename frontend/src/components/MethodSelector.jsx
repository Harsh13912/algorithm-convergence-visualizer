import React from 'react';
import { GitBranch } from 'lucide-react';

const methods = [
  {
    id: 'bisection',
    name: 'Bisection Method',
    description: 'Interval halving method',
    color: 'bg-blue-500',
    lightColor: 'bg-blue-100',
    borderColor: 'border-blue-300',
    textColor: 'text-blue-700',
    ringColor: 'ring-blue-400',
    params: ['a', 'b']
  },
  {
    id: 'regula_falsi',
    name: 'Regula Falsi',
    description: 'False position method',
    color: 'bg-green-500',
    lightColor: 'bg-green-100',
    borderColor: 'border-green-300',
    textColor: 'text-green-700',
    ringColor: 'ring-green-400',
    params: ['a', 'b']
  },
  {
    id: 'newton_raphson',
    name: 'Newton-Raphson',
    description: 'Tangent method',
    color: 'bg-purple-500',
    lightColor: 'bg-purple-100',
    borderColor: 'border-purple-300',
    textColor: 'text-purple-700',
    ringColor: 'ring-purple-400',
    params: ['x0']
  },
  {
    id: 'secant',
    name: 'Secant Method',
    description: 'Two-point method',
    color: 'bg-orange-500',
    lightColor: 'bg-orange-100',
    borderColor: 'border-orange-300',
    textColor: 'text-orange-700',
    ringColor: 'ring-orange-400',
    params: ['x0', 'x1']
  },
  {
    id: 'iteration',
    name: 'Fixed Point Iteration',
    description: 'Successive approximation',
    color: 'bg-pink-500',
    lightColor: 'bg-pink-100',
    borderColor: 'border-pink-300',
    textColor: 'text-pink-700',
    ringColor: 'ring-pink-400',
    params: ['x0']
  }
];

const MethodSelector = ({ selectedMethod, setSelectedMethod }) => {
  return (
    <div className="glass rounded-2xl shadow-card p-8 card-hover" style={{ animationDelay: '0.1s' }}>
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2.5 bg-gradient-to-br from-accent-400 to-accent-600 rounded-xl shadow-lg">
          <GitBranch className="text-white" size={24} />
        </div>
        <h2 className="text-2xl font-bold text-gray-800">Select Method</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {methods.map((method) => (
          <button
            key={method.id}
            onClick={() => setSelectedMethod(method.id)}
            className={`
              relative p-5 rounded-xl border-2 transition-all text-left group
              ${selectedMethod === method.id 
                ? `${method.borderColor} ${method.lightColor} shadow-lg scale-105` 
                : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-md hover:scale-102'
              }
            `}
          >
            <div className="flex items-start gap-3">
              <div className={`w-4 h-4 rounded-full ${method.color} mt-1 flex-shrink-0 shadow-sm transition-shadow ${
                selectedMethod === method.id ? `ring-4 ${method.ringColor} ring-opacity-40` : ''
              }`}>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className={`font-bold text-base mb-1.5 ${
                  selectedMethod === method.id ? method.textColor : 'text-gray-800'
                }`}>
                  {method.name}
                </h3>
                <p className="text-xs text-gray-600 mb-3 leading-relaxed">{method.description}</p>
                <div className="flex gap-1.5 flex-wrap">
                  {method.params.map((param) => (
                    <span 
                      key={param}
                      className={`text-xs font-mono font-semibold px-2.5 py-1 rounded-md ${
                        selectedMethod === method.id 
                          ? `${method.lightColor} ${method.textColor} border ${method.borderColor}`
                          : 'bg-gray-100 text-gray-700 border border-gray-200'
                      }`}
                    >
                      {param}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            
            {selectedMethod === method.id && (
              <div className="absolute top-3 right-3">
                <div className={`w-6 h-6 ${method.color} rounded-full flex items-center justify-center shadow-md animate-scale-in`}>
                  <svg className="w-3.5 h-3.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

export default MethodSelector;
