import React, { useState } from 'react';
import { Table, ChevronDown, ChevronUp } from 'lucide-react';

const StepTable = ({ result }) => {
  const [collapsed, setCollapsed] = useState(false);

  if (!result || !result.steps || result.steps.length === 0) {
    return null;
  }

  // Get column headers based on the data in steps
  // Claude's Columns
  // const getColumns = () => {
  //   if (result.steps.length === 0) return [];
  //
  //   const firstStep = result.steps[0];
  //   const columns = ['iteration'];
  //
  //   // Add all other keys except iteration
  //   Object.keys(firstStep).forEach(key => {
  //     if (key !== 'iteration') {
  //       columns.push(key);
  //     }
  //   });
  //
  //   return columns;
  // };
  // Mam's Columns
  const getColumns = () => {
      if (result.steps.length === 0) return [];

      // Filter columns to match your mam's specific layouts
      switch (result.method) {
          case 'Bisection Method':
          case 'Regula Falsi Method':
              return ['iteration', 'a', 'b', 'c', 'f(c)', 'error'];

          case 'Newton-Raphson Method':
              return ['iteration', 'x', 'f(x)', 'error'];

          case 'Secant Method':
              return ['iteration', 'x0', 'x1', 'x_new', 'f(x_new)', 'error'];

          case 'Fixed Point Iteration':
              return ['iteration', 'x', 'g(x)', 'error'];

          default:
              // Fallback just in case
              const firstStep = result.steps[0];
              const columns = ['iteration'];
              Object.keys(firstStep).forEach(key => {
                  if (key !== 'iteration') columns.push(key);
              });
              return columns;
      }
  };

  const columns = getColumns();

  const formatValue = (value) => {
    if (typeof value === 'number') {
      // Use scientific notation for very small numbers
      if (Math.abs(value) < 0.0001 && value !== 0) {
        return value.toExponential(4);
      }
      return value.toFixed(6);
    }
    return value;
  };

  const formatHeader = (header) => {
    // Convert snake_case to Title Case and handle special cases
    // Claude's
    // const specialCases = {
    //   'f(a)': 'f(a)',
    //   'f(b)': 'f(b)',
    //   'f(c)': 'f(c)',
    //   'f(x)': 'f(x)',
    //   "f'(x)": "f'(x)",
    //   'f(x0)': 'f(x₀)',
    //   'f(x1)': 'f(x₁)',
    //   'f(x_new)': 'f(xₙ)',
    //   'x_new': 'xₙ',
    //   'g(x)': 'g(x)',
    //   'interval_width': 'Width'
    // };
    // Mam's
    const specialCases = {
        'f(a)': 'f(a)',
        'f(b)': 'f(b)',
        'f(c)': 'f(c)',
        'x': 'x_n',
        'f(x)': 'f(x_n)',
        "f'(x)": "f'(x)",
        'f(x0)': 'f(x₀)',
        'f(x1)': 'f(x₁)',
        'x_new': 'x_n+1',
        'f(x_new)': 'f(x_n+1)',
        'g(x)': 'g(x)',
        'interval_width': 'Width'
    };

    if (specialCases[header]) return specialCases[header];
    
    return header
      .split('_')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  return (
    <div className="glass rounded-2xl shadow-card p-8">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-gradient-to-br from-purple-400 to-purple-600 rounded-xl shadow-lg">
            <Table className="text-white" size={24} />
          </div>
          <h2 className="text-2xl font-bold text-gray-800">Step-by-Step Iterations</h2>
        </div>
        
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="flex items-center gap-2 px-4 py-2.5 bg-white border-2 border-gray-200 hover:border-primary-300 hover:bg-primary-50 rounded-xl transition-all text-sm font-semibold shadow-sm hover:shadow-md"
        >
          {collapsed ? (
            <>
              <ChevronDown size={18} className="text-primary-600" />
              <span className="text-gray-700">Expand Table</span>
            </>
          ) : (
            <>
              <ChevronUp size={18} className="text-primary-600" />
              <span className="text-gray-700">Collapse Table</span>
            </>
          )}
        </button>
      </div>

      {!collapsed && (
        <div className="overflow-x-auto rounded-xl border-2 border-gray-100">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gradient-to-r from-primary-500 to-accent-500">
                {columns.map((column) => (
                  <th 
                    key={column}
                    className="px-5 py-4 text-left font-bold text-white whitespace-nowrap"
                  >
                    {formatHeader(column)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="bg-white">
              {result.steps.map((step, index) => (
                <tr 
                  key={index}
                  className={`
                    border-b-2 border-gray-100 hover:bg-primary-50 transition-all
                    ${index === result.steps.length - 1 ? 'bg-gradient-to-r from-green-50 to-green-100 font-semibold border-green-200' : ''}
                  `}
                >
                  {columns.map((column) => (
                    <td 
                      key={column}
                      className={`px-5 py-4 font-mono whitespace-nowrap ${
                        index === result.steps.length - 1 ? 'text-green-900' : 'text-gray-800'
                      } ${column === 'iteration' ? 'font-bold' : ''}`}
                    >
                      {formatValue(step[column])}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {collapsed && (
        <div className="text-center py-8 bg-gradient-to-br from-gray-50 to-white rounded-xl border-2 border-gray-100">
          <div className="inline-flex items-center gap-2 text-gray-600">
            <Table size={20} className="text-primary-500" />
            <p className="text-sm font-medium">
              Click "Expand Table" to view <span className="font-bold text-primary-600">{result.steps.length}</span> iterations
            </p>
          </div>
        </div>
      )}

      {/* Summary note */}
      {!collapsed && (
        <div className="mt-5 p-4 bg-gradient-to-r from-yellow-50 to-amber-50 border-2 border-yellow-200 rounded-xl">
          <p className="text-sm text-yellow-800 flex items-center gap-2">
            <span className="font-bold">💡 Note:</span> 
            <span>The last row (highlighted in green) shows the final iteration where convergence was achieved.</span>
          </p>
        </div>
      )}
    </div>
  );
};

export default StepTable;
