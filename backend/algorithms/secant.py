import numpy as np

def secant(func, x0, x1, tolerance=0.0001, max_iterations=50):
    """
    Secant Method for finding roots
    
    Args:
        func: Function to find root of
        x0: First initial guess
        x1: Second initial guess
        tolerance: Convergence tolerance
        max_iterations: Maximum number of iterations
    
    Returns:
        dict: Results including root, steps, and convergence info
    """
    steps = []
    
    iteration = 0
    
    while iteration < max_iterations:
        fx0 = func(x0)
        fx1 = func(x1)
        
        # Check if denominator is too small (avoid division by zero)
        if abs(fx1 - fx0) < 1e-10:
            return {
                "method": "Secant Method",
                "error": "Function values too close. Division by zero risk.",
                "converged": False,
                "steps": steps
            }
        
        # Secant formula: x_new = x1 - f(x1) * (x1 - x0) / (f(x1) - f(x0))
        x_new = x1 - fx1 * (x1 - x0) / (fx1 - fx0)
        fx_new = func(x_new)
        
        # Calculate error
        error = abs(x_new - x1)
        
        # Store step information
        steps.append({
            "iteration": iteration + 1,
            "x0": float(x0),
            "x1": float(x1),
            "f(x0)": float(fx0),
            "f(x1)": float(fx1),
            "x_new": float(x_new),
            "f(x_new)": float(fx_new),
            "error": float(error)
        })
        
        # Check convergence
        if abs(fx_new) < tolerance or error < tolerance:
            return {
                "method": "Secant Method",
                "root": float(x_new),
                "iterations": iteration + 1,
                "converged": True,
                "final_error": float(error),
                "final_function_value": float(fx_new),
                "steps": steps
            }
        
        # Update points for next iteration
        x0 = x1
        x1 = x_new
        
        iteration += 1
    
    # Did not converge
    return {
        "method": "Secant Method",
        "root": float(x_new),
        "iterations": max_iterations,
        "converged": False,
        "final_error": float(error),
        "final_function_value": float(fx_new),
        "steps": steps,
        "message": "Maximum iterations reached without convergence"
    }
