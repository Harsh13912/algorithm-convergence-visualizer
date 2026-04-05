import React from 'react';
import { Calculator } from 'lucide-react';

const EquationInput = ({ equation, setEquation }) => {
  return (
    <div className="glass rounded-2xl shadow-card p-8 card-hover">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2.5 bg-gradient-to-br from-primary-400 to-primary-600 rounded-xl shadow-lg">
          <Calculator className="text-white" size={24} />
        </div>
        <h2 className="text-2xl font-bold text-gray-800">Enter Equation</h2>
      </div>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Equation f(x) = 0
          </label>
          <input
            type="text"
            value={equation}
            onChange={(e) => setEquation(e.target.value)}
            placeholder="e.g., x^3 - 2*x - 5"
            className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-400 focus:border-primary-400 transition-all outline-none text-lg font-mono bg-white hover:border-gray-300"
          />
        </div>
        
        <div className="bg-gradient-to-br from-primary-50 to-accent-50 border border-primary-200 rounded-xl p-4">
          <p className="text-sm font-semibold text-primary-800 mb-2 flex items-center gap-2">
            <span className="text-lg">💡</span> Quick Tips
          </p>
          <ul className="text-xs text-primary-700 space-y-1.5 ml-4">
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary-500"></span>
              Use <code className="bg-white px-2 py-0.5 rounded font-mono text-primary-800">^</code> or <code className="bg-white px-2 py-0.5 rounded font-mono text-primary-800">**</code> for powers: x^2, x**3
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary-500"></span>
              Multiplication: 2*x or 2x
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary-500"></span>
              Functions: sin(x), cos(x), exp(x), log(x), sqrt(x)
            </li>
          </ul>
        </div>
        
        <div className="grid grid-cols-2 gap-2.5 text-xs">
          <button
            onClick={() => setEquation('x^3 - 2*x - 5')}
            className="px-4 py-3 bg-white border-2 border-gray-200 hover:border-primary-300 hover:bg-primary-50 rounded-lg transition-all font-medium text-gray-700 hover:text-primary-700"
          >
            x³ - 2x - 5
          </button>
          <button
            onClick={() => setEquation('x^2 - 4')}
            className="px-4 py-3 bg-white border-2 border-gray-200 hover:border-primary-300 hover:bg-primary-50 rounded-lg transition-all font-medium text-gray-700 hover:text-primary-700"
          >
            x² - 4
          </button>
          <button
            onClick={() => setEquation('sin(x) - x/2')}
            className="px-4 py-3 bg-white border-2 border-gray-200 hover:border-primary-300 hover:bg-primary-50 rounded-lg transition-all font-medium text-gray-700 hover:text-primary-700"
          >
            sin(x) - x/2
          </button>
          <button
            onClick={() => setEquation('exp(x) - 3*x')}
            className="px-4 py-3 bg-white border-2 border-gray-200 hover:border-primary-300 hover:bg-primary-50 rounded-lg transition-all font-medium text-gray-700 hover:text-primary-700"
          >
            eˣ - 3x
          </button>
        </div>
      </div>
    </div>
  );
};

export default EquationInput;
