import React from 'react';
import { Settings, Play, Sparkles } from 'lucide-react';

const ParameterPanel = ({ 
  selectedMethod, 
  parameters, 
  setParameters, 
  onSolve, 
  loading 
}) => {
  
  const getRequiredParams = () => {
    switch(selectedMethod) {
      case 'bisection':
      case 'regula_falsi':
        return ['a', 'b'];
      case 'newton_raphson':
      case 'iteration':
        return ['x0'];
      case 'secant':
        return ['x0', 'x1'];
      default:
        return [];
    }
  };

  const paramLabels = {
    'a': 'Left endpoint (a)',
    'b': 'Right endpoint (b)',
    'x0': 'Initial guess (x₀)',
    'x1': 'Second guess (x₁)',
  };

  const requiredParams = getRequiredParams();

  return (
    <div className="glass rounded-2xl shadow-card p-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2.5 bg-gradient-to-br from-primary-400 to-primary-600 rounded-xl shadow-lg">
          <Settings className="text-white" size={24} />
        </div>
        <h2 className="text-2xl font-bold text-gray-800">Parameters</h2>
      </div>
      
      <div className="space-y-6">
        {/* Method-specific parameters */}
        {requiredParams.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {requiredParams.map((param) => (
              <div key={param}>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  {paramLabels[param]}
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={parameters[param] || ''}
                  onChange={(e) => setParameters({
                    ...parameters,
                    [param]: e.target.value
                  })}
                  placeholder={`Enter ${param}`}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-400 focus:border-primary-400 transition-all outline-none bg-white hover:border-gray-300 font-mono"
                />
              </div>
            ))}
          </div>
        )}

        {/* Common parameters */}
        <div className="border-t-2 border-gray-100 pt-6">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles size={18} className="text-primary-600" />
            <h3 className="text-base font-bold text-gray-700">Convergence Settings</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Tolerance (ε)
              </label>
              <input
                type="number"
                step="0.0001"
                value={parameters.tolerance || ''}
                onChange={(e) => setParameters({
                  ...parameters,
                  tolerance: e.target.value
                })}
                placeholder="0.0001"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-400 focus:border-primary-400 transition-all outline-none bg-white hover:border-gray-300 font-mono"
              />
            </div>
            
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Max Iterations
              </label>
              <input
                type="number"
                step="1"
                value={parameters.max_iterations || ''}
                onChange={(e) => setParameters({
                  ...parameters,
                  max_iterations: e.target.value
                })}
                placeholder="50"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-400 focus:border-primary-400 transition-all outline-none bg-white hover:border-gray-300 font-mono"
              />
            </div>
          </div>
        </div>

        {/* Solve button */}
        <button
          onClick={onSolve}
          disabled={loading}
          className={`
            w-full py-4 rounded-xl font-bold text-white text-lg
            transition-all duration-200
            flex items-center justify-center gap-3
            ${loading 
              ? 'bg-gradient-to-r from-gray-300 to-gray-400 cursor-not-allowed opacity-60' 
              : 'bg-gradient-to-r from-primary-500 to-accent-500 hover:from-primary-600 hover:to-accent-600 hover:shadow-xl active:scale-98 shadow-lg'
            }
          `}
        >
          {loading ? (
            <>
              <div className="animate-spin rounded-full h-6 w-6 border-3 border-white border-t-transparent"></div>
              <span>Solving...</span>
            </>
          ) : (
            <>
              <Play size={24} fill="white" />
              <span>Solve Equation</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default ParameterPanel;
