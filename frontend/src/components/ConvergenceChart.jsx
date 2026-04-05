import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingDown } from 'lucide-react';

const ConvergenceChart = ({ result }) => {
  if (!result || !result.steps || result.steps.length === 0) {
    return null;
  }

  // Prepare data for error convergence chart
  const errorData = result.steps.map(step => ({
    iteration: step.iteration,
    error: step.error,
    absoluteError: Math.abs(step.error)
  }));

  // Prepare data for function value chart
  const functionData = result.steps.map(step => {
    // Different methods store f(x) differently
    let fx = 0;
    if (step['f(c)'] !== undefined) fx = Math.abs(step['f(c)']);
    else if (step['f(x)'] !== undefined) fx = Math.abs(step['f(x)']);
    else if (step['f(x_new)'] !== undefined) fx = Math.abs(step['f(x_new)']);
    
    return {
      iteration: step.iteration,
      functionValue: fx
    };
  });

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white px-4 py-3 rounded-xl shadow-lg border-2 border-primary-200">
          <p className="font-semibold text-gray-800 mb-1">Iteration {label}</p>
          {payload.map((entry, index) => (
            <p key={index} className="text-sm font-mono" style={{ color: entry.color }}>
              {entry.name}: {entry.value.toExponential(4)}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="glass rounded-2xl shadow-card p-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2.5 bg-gradient-to-br from-green-400 to-green-600 rounded-xl shadow-lg">
          <TrendingDown className="text-white" size={24} />
        </div>
        <h2 className="text-2xl font-bold text-gray-800">Convergence Analysis</h2>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-gradient-to-br from-blue-50 via-blue-100 to-blue-50 rounded-xl p-5 border-2 border-blue-200 card-hover">
          <p className="text-xs font-semibold text-blue-600 mb-1 uppercase tracking-wide">Root Found</p>
          <p className="text-2xl font-bold text-blue-900 font-mono">
            {result.root?.toFixed(6)}
          </p>
        </div>
        
        <div className="bg-gradient-to-br from-green-50 via-green-100 to-green-50 rounded-xl p-5 border-2 border-green-200 card-hover">
          <p className="text-xs font-semibold text-green-600 mb-1 uppercase tracking-wide">Iterations</p>
          <p className="text-2xl font-bold text-green-900">
            {result.iterations}
          </p>
        </div>
        
        <div className="bg-gradient-to-br from-purple-50 via-purple-100 to-purple-50 rounded-xl p-5 border-2 border-purple-200 card-hover">
          <p className="text-xs font-semibold text-purple-600 mb-1 uppercase tracking-wide">Final Error</p>
          <p className="text-lg font-bold text-purple-900 font-mono">
            {result.final_error?.toExponential(2)}
          </p>
        </div>
        
        <div className={`rounded-xl p-5 border-2 card-hover ${
          result.converged 
            ? 'bg-gradient-to-br from-green-50 via-green-100 to-green-50 border-green-300' 
            : 'bg-gradient-to-br from-red-50 via-red-100 to-red-50 border-red-300'
        }`}>
          <p className={`text-xs font-semibold mb-1 uppercase tracking-wide ${
            result.converged ? 'text-green-600' : 'text-red-600'
          }`}>
            Status
          </p>
          <p className={`text-xl font-bold flex items-center gap-2 ${
            result.converged ? 'text-green-900' : 'text-red-900'
          }`}>
            {result.converged ? (
              <>
                <span className="text-2xl">✓</span>
                <span>Converged</span>
              </>
            ) : (
              <>
                <span className="text-2xl">✗</span>
                <span>No Converge</span>
              </>
            )}
          </p>
        </div>
      </div>

      {/* Error Convergence Chart */}
      <div className="mb-8 bg-gradient-to-br from-gray-50 to-white p-6 rounded-xl border-2 border-gray-100">
        <h3 className="text-base font-bold text-gray-700 mb-4 flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-primary-500"></span>
          Error Convergence
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={errorData} margin={{ top: 5, right: 30, left: 20, bottom: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" strokeWidth={1.5} />
            <XAxis 
              dataKey="iteration" 
              label={{ value: 'Iteration', position: 'insideBottom', offset: -10, style: { fontWeight: 600, fill: '#374151', fontSize: 14 } }}
              stroke="#6b7280"
              style={{ fontWeight: 500 }}
              height={60}
            />
            <YAxis 
              label={{ value: 'Error', angle: -90, position: 'insideLeft', offset: 10, style: { fontWeight: 600, fill: '#374151', fontSize: 14 } }}
              stroke="#6b7280"
              scale="log"
              domain={['auto', 'auto']}
              style={{ fontWeight: 500 }}
              width={80}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ fontWeight: 600, paddingTop: '10px' }} />
            <Line 
              type="monotone" 
              dataKey="absoluteError" 
              stroke="#14b8a6" 
              strokeWidth={3}
              name="Absolute Error"
              dot={{ fill: '#14b8a6', r: 5, strokeWidth: 2, stroke: '#fff' }}
              activeDot={{ r: 7, strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Function Value Chart */}
      <div className="bg-gradient-to-br from-gray-50 to-white p-6 rounded-xl border-2 border-gray-100">
        <h3 className="text-base font-bold text-gray-700 mb-4 flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-green-500"></span>
          Function Value |f(x)|
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={functionData} margin={{ top: 5, right: 30, left: 20, bottom: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" strokeWidth={1.5} />
            <XAxis 
              dataKey="iteration" 
              label={{ value: 'Iteration', position: 'insideBottom', offset: -10, style: { fontWeight: 600, fill: '#374151', fontSize: 14 } }}
              stroke="#6b7280"
              style={{ fontWeight: 500 }}
              height={60}
            />
            <YAxis 
              label={{ value: '|f(x)|', angle: -90, position: 'insideLeft', offset: 10, style: { fontWeight: 600, fill: '#374151', fontSize: 14 } }}
              stroke="#6b7280"
              scale="log"
              domain={['auto', 'auto']}
              style={{ fontWeight: 500 }}
              width={80}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ fontWeight: 600, paddingTop: '10px' }} />
            <Line 
              type="monotone" 
              dataKey="functionValue" 
              stroke="#10b981" 
              strokeWidth={3}
              name="|f(x)|"
              dot={{ fill: '#10b981', r: 5, strokeWidth: 2, stroke: '#fff' }}
              activeDot={{ r: 7, strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ConvergenceChart;
