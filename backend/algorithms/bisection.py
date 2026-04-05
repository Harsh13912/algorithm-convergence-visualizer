import numpy as np

def bisection(func, a, b, tolerance=0.0001, max_iterations=50):
    """
    Bisection Method for finding roots
    
    Args:
        func: Function to find root of
        a: Left endpoint of interval
        b: Right endpoint of interval
        tolerance: Convergence tolerance
        max_iterations: Maximum number of iterations
    
    Returns:
        dict: Results including root, steps, and convergence info
    """
    steps = []
    
    # Check if root exists in interval
    fa = func(a)
    fb = func(b)
    
    if fa * fb > 0:
        return {
            "error": "Function has same sign at both endpoints. No root guaranteed in interval.",
            "converged": False
        }
    
    iteration = 0
    c = a
    
    while iteration < max_iterations:
        # Calculate midpoint
        c_old = c
        c = (a + b) / 2
        fc = func(c)
        
        # Calculate error
        if iteration > 0:
            error = abs(c - c_old)
        else:
            error = abs(b - a)
        
        # Store step information
        steps.append({
            "iteration": iteration + 1,
            "a": float(a),
            "b": float(b),
            "c": float(c),
            "f(c)": float(fc),
            "error": float(error),
            "interval_width": float(b - a)
        })
        
        # Check convergence
        if abs(fc) < tolerance or error < tolerance:
            return {
                "method": "Bisection Method",
                "root": float(c),
                "iterations": iteration + 1,
                "converged": True,
                "final_error": float(error),
                "final_function_value": float(fc),
                "steps": steps
            }
        
        # Update interval
        if func(a) * fc < 0:
            b = c
        else:
            a = c
        
        iteration += 1
    
    # Did not converge
    return {
        "method": "Bisection Method",
        "root": float(c),
        "iterations": max_iterations,
        "converged": False,
        "final_error": float(error),
        "final_function_value": float(fc),
        "steps": steps,
        "message": "Maximum iterations reached without convergence"
    }
