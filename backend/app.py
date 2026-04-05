from flask import Flask, request, jsonify
from flask_cors import CORS
from algorithms.bisection import bisection
from algorithms.regula_falsi import regula_falsi
from algorithms.newton_raphson import newton_raphson
from algorithms.secant import secant
from algorithms.iteration import iteration
from utils.equation_parser import parse_equation, validate_equation

app = Flask(__name__)
CORS(app)

@app.route('/api/health', methods=['GET'])
def health():
    """Health check endpoint"""
    return jsonify({"status": "healthy", "message": "API is running"})

@app.route('/api/solve', methods=['POST'])
def solve():
    """
    Main endpoint to solve equations using different numerical methods
    """
    try:
        data = request.json
        
        # Extract parameters
        equation = data.get('equation')
        method = data.get('method')
        tolerance = float(data.get('tolerance', 0.0001))
        max_iterations = int(data.get('max_iterations', 50))
        
        # Validate equation
        if not equation:
            return jsonify({"error": "Equation is required"}), 400
        
        if not validate_equation(equation):
            return jsonify({"error": "Invalid equation format"}), 400
        
        # Parse equation to get function
        func, func_derivative = parse_equation(equation)
        
        # Method-specific parameters
        result = None
        
        if method == 'bisection':
            a = float(data.get('a'))
            b = float(data.get('b'))
            result = bisection(func, a, b, tolerance, max_iterations)
            
        elif method == 'regula_falsi':
            a = float(data.get('a'))
            b = float(data.get('b'))
            result = regula_falsi(func, a, b, tolerance, max_iterations)
            
        elif method == 'newton_raphson':
            x0 = float(data.get('x0'))
            result = newton_raphson(func, func_derivative, x0, tolerance, max_iterations)
            
        elif method == 'secant':
            x0 = float(data.get('x0'))
            x1 = float(data.get('x1'))
            result = secant(func, x0, x1, tolerance, max_iterations)
            
        elif method == 'iteration':
            x0 = float(data.get('x0'))
            result = iteration(func, x0, tolerance, max_iterations)
            
        else:
            return jsonify({"error": "Invalid method. Choose from: bisection, regula_falsi, newton_raphson, secant, iteration"}), 400
        
        return jsonify(result)
    
    except ValueError as e:
        return jsonify({"error": f"Invalid input: {str(e)}"}), 400
    except Exception as e:
        return jsonify({"error": f"Server error: {str(e)}"}), 500

@app.route('/api/methods', methods=['GET'])
def get_methods():
    """Return available methods and their requirements"""
    methods = {
        "bisection": {
            "name": "Bisection Method",
            "params": ["a", "b"],
            "description": "Requires interval [a, b] where f(a) and f(b) have opposite signs"
        },
        "regula_falsi": {
            "name": "Regula Falsi (False Position)",
            "params": ["a", "b"],
            "description": "Similar to bisection but uses linear interpolation"
        },
        "newton_raphson": {
            "name": "Newton-Raphson Method",
            "params": ["x0"],
            "description": "Requires initial guess x0 and uses derivative"
        },
        "secant": {
            "name": "Secant Method",
            "params": ["x0", "x1"],
            "description": "Requires two initial guesses, approximates derivative"
        },
        "iteration": {
            "name": "Fixed Point Iteration",
            "params": ["x0"],
            "description": "Requires initial guess x0, converts f(x)=0 to x=g(x)"
        }
    }
    return jsonify(methods)

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
