import numpy as np

def newton_raphson(func, func_derivative, x0, tolerance=0.0001, max_iterations=50):
    """
    Newton-Raphson Method for finding roots
    
    Args:
        func: Function to find root of
        func_derivative: Derivative of the function
        x0: Initial guess
        tolerance: Convergence tolerance
        max_iterations: Maximum number of iterations
    
    Returns:
        dict: Results including root, steps, and convergence info
    """
    steps = []
    
    x = x0
    iteration = 0
    
    while iteration < max_iterations:
        fx = func(x)
        fpx = func_derivative(x)
        
        # Check if derivative is too small (avoid division by zero)
        if abs(fpx) < 1e-10:
            return {
                "method": "Newton-Raphson Method",
                "error": "Derivative too close to zero. Method fails.",
                "converged": False,
                "steps": steps
            }
        
        # Newton-Raphson formula: x_new = x - f(x)/f'(x)
        x_new = x - fx / fpx
        
        # Calculate error
        error = abs(x_new - x)
        
        # Store step information
        steps.append({
            "iteration": iteration + 1,
            "x": float(x),
            "f(x)": float(fx),
            "f'(x)": float(fpx),
            "x_new": float(x_new),
            "error": float(error)
        })
        
        # Check convergence
        if abs(fx) < tolerance or error < tolerance:
            return {
                "method": "Newton-Raphson Method",
                "root": float(x_new),
                "iterations": iteration + 1,
                "converged": True,
                "final_error": float(error),
                "final_function_value": float(func(x_new)),
                "steps": steps
            }
        
        # Update x for next iteration
        x = x_new
        iteration += 1
    
    # Did not converge
    return {
        "method": "Newton-Raphson Method",
        "root": float(x),
        "iterations": max_iterations,
        "converged": False,
        "final_error": float(error),
        "final_function_value": float(func(x)),
        "steps": steps,
        "message": "Maximum iterations reached without convergence"
    }
