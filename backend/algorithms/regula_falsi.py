import numpy as np

def regula_falsi(func, a, b, tolerance=0.0001, max_iterations=50):
    """
    Regula Falsi (False Position) Method for finding roots
    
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
        fa = func(a)
        fb = func(b)
        
        # Calculate intersection point using linear interpolation
        c_old = c
        c = (a * fb - b * fa) / (fb - fa)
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
            "f(a)": float(fa),
            "f(b)": float(fb),
            "f(c)": float(fc),
            "error": float(error)
        })
        
        # Check convergence
        if abs(fc) < tolerance or error < tolerance:
            return {
                "method": "Regula Falsi Method",
                "root": float(c),
                "iterations": iteration + 1,
                "converged": True,
                "final_error": float(error),
                "final_function_value": float(fc),
                "steps": steps
            }
        
        # Update interval (keep the side where sign changes)
        if fa * fc < 0:
            b = c
        else:
            a = c
        
        iteration += 1
    
    # Did not converge
    return {
        "method": "Regula Falsi Method",
        "root": float(c),
        "iterations": max_iterations,
        "converged": False,
        "final_error": float(error),
        "final_function_value": float(fc),
        "steps": steps,
        "message": "Maximum iterations reached without convergence"
    }
