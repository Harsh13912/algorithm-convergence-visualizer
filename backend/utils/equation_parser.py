import sympy as sp
import numpy as np
from sympy.parsing.sympy_parser import parse_expr, standard_transformations, implicit_multiplication_application

def parse_equation(equation_str):
    """
    Parse a string equation and return both the function and its derivative
    
    Args:
        equation_str: String like "x**3 - 2*x - 5" or "x^3 - 2x - 5"
    
    Returns:
        tuple: (function, derivative_function)
    """
    try:
        # Clean up the equation string
        equation_str = equation_str.strip()
        
        # Replace ^ with ** for Python syntax
        equation_str = equation_str.replace('^', '**')
        
        # Define the symbol
        x = sp.Symbol('x')
        
        # Parse the expression with implicit multiplication
        transformations = standard_transformations + (implicit_multiplication_application,)
        expr = parse_expr(equation_str, transformations=transformations, local_dict={'x': x})
        
        # Create derivative
        derivative_expr = sp.diff(expr, x)
        
        # Convert to numpy-compatible functions
        func = sp.lambdify(x, expr, 'numpy')
        func_derivative = sp.lambdify(x, derivative_expr, 'numpy')
        
        return func, func_derivative
    
    except Exception as e:
        raise ValueError(f"Error parsing equation: {str(e)}")

def validate_equation(equation_str):
    """
    Validate that the equation string is parseable
    
    Args:
        equation_str: String equation
    
    Returns:
        bool: True if valid, False otherwise
    """
    try:
        if not equation_str or not isinstance(equation_str, str):
            return False
        
        # Try to parse it
        parse_equation(equation_str)
        return True
    
    except:
        return False

def evaluate_function(equation_str, x_value):
    """
    Evaluate a function at a specific x value
    
    Args:
        equation_str: String equation
        x_value: Value to evaluate at
    
    Returns:
        float: f(x_value)
    """
    func, _ = parse_equation(equation_str)
    return float(func(x_value))
