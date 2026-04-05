import { useState } from 'react';
import axios from 'axios';
import EquationInput from './components/EquationInput';
import MethodSelector from './components/MethodSelector';
import ParameterPanel from './components/ParameterPanel';
import ConvergenceChart from './components/ConvergenceChart';
import StepTable from './components/StepTable';
import { AlertCircle, Github } from 'lucide-react';

// Configure axios base URL
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

function App() {
  const [equation, setEquation] = useState('x^3 - 2*x - 5');
  const [selectedMethod, setSelectedMethod] = useState('newton_raphson');
  const [parameters, setParameters] = useState({
    x0: '2',
    a: '1',
    b: '3',
    x1: '2.5',
    tolerance: '0.0001',
    max_iterations: '50'
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSolve = async () => {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      // Prepare request data
      const requestData = {
        equation: equation,
        method: selectedMethod,
        tolerance: parseFloat(parameters.tolerance),
        max_iterations: parseInt(parameters.max_iterations)
      };

      // Add method-specific parameters
      if (selectedMethod === 'bisection' || selectedMethod === 'regula_falsi') {
        requestData.a = parseFloat(parameters.a);
        requestData.b = parseFloat(parameters.b);
      } else if (selectedMethod === 'newton_raphson' || selectedMethod === 'iteration') {
        requestData.x0 = parseFloat(parameters.x0);
      } else if (selectedMethod === 'secant') {
        requestData.x0 = parseFloat(parameters.x0);
        requestData.x1 = parseFloat(parameters.x1);
      }

      // Make API call
      const response = await axios.post(`${API_URL}/api/solve`, requestData);
      
      if (response.data.error) {
        setError(response.data.error);
      } else {
        setResult(response.data);
      }
    } catch (err) {
      console.error('Error:', err);
      if (err.response && err.response.data && err.response.data.error) {
        setError(err.response.data.error);
      } else if (err.message) {
        setError(`Error: ${err.message}. Make sure the backend server is running on ${API_URL}`);
      } else {
        setError('An unexpected error occurred. Please check the console for details.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-candal text-white mb-4 tracking-tight drop-shadow-md">
            Algorithm Convergence Visualizer
          </h1>
          <p className="text-white/95 text-lg md:text-xl drop-shadow font-medium">
            Numerical Methods Root Finding • Educational Tool
          </p>
        </div>

        {/* Input Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <EquationInput equation={equation} setEquation={setEquation} />
          <MethodSelector 
            selectedMethod={selectedMethod} 
            setSelectedMethod={setSelectedMethod} 
          />
        </div>

        {/* Parameter Panel */}
        <div className="mb-6">
          <ParameterPanel
            selectedMethod={selectedMethod}
            parameters={parameters}
            setParameters={setParameters}
            onSolve={handleSolve}
            loading={loading}
          />
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 animate-scale-in">
            <div className="glass border-l-4 border-red-500 p-5 rounded-2xl shadow-card">
              <div className="flex items-start gap-4">
                <div className="p-2 bg-red-100 rounded-xl">
                  <AlertCircle className="text-red-600 flex-shrink-0" size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-red-900 mb-1 text-lg">Error Occurred</h3>
                  <p className="text-red-800 text-sm leading-relaxed">{error}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Results Section */}
        {result && !error && (
          <>
            <div className="mb-6">
              <ConvergenceChart result={result} />
            </div>
            
            <div className="mb-6">
              <StepTable result={result} />
            </div>
          </>
        )}

        {/* Footer */}
        <footer className="mt-16 text-center">
          <div className="inline-flex flex-col items-center gap-3">
            <a 
              href="https://github.com/Harsh13912/algorithm-convergence-visualizer" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-white/90 hover:text-white transition-colors font-semibold"
            >
              <Github size={20} />
              <span>View on GitHub</span>
            </a>
            <p className="text-white/80 text-sm font-medium drop-shadow">
              Built with React, Flask, and ❤️ for Numerical Methods Education
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
