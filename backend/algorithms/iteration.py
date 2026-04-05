import numpy as np

def iteration(func, x0, tolerance=0.0001, max_iterations=50):
    """
    Fixed Point Iteration Method for finding roots
    
    Converts f(x) = 0 to x = g(x) where g(x) = x + f(x)
    
    Args:
        func: Function to find root of (f(x))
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
        
        # Convert f(x) = 0 to x = g(x) using g(x) = x + f(x)
        # This is a simple rearrangement; more sophisticated g(x) could be used
        # Alternative: g(x) = x - lambda*f(x) with small lambda for convergence
        
        # Using g(x) = x - 0.1*f(x) for better convergence
        # You can also try g(x) = x + f(x) or other formulations
        lambda_param = 0.1  # Damping parameter
        
        g_x = x - lambda_param * fx
        x_new = g_x
        
        # Calculate error
        error = abs(x_new - x)
        
        # Store step information
        steps.append({
            "iteration": iteration + 1,
            "x": float(x),
            "f(x)": float(fx),
            "g(x)": float(g_x),
            "x_new": float(x_new),
            "error": float(error)
        })
        
        # Check convergence
        if abs(fx) < tolerance or error < tolerance:
            return {
                "method": "Fixed Point Iteration",
                "root": float(x_new),
                "iterations": iteration + 1,
                "converged": True,
                "final_error": float(error),
                "final_function_value": float(func(x_new)),
                "steps": steps
            }
        
        # Check for divergence
        if abs(x_new) > 1e10:
            return {
                "method": "Fixed Point Iteration",
                "error": "Method is diverging. Try a different initial guess or method.",
                "converged": False,
                "steps": steps
            }
        
        # Update x for next iteration
        x = x_new
        iteration += 1
    
    # Did not converge
    return {
        "method": "Fixed Point Iteration",
        "root": float(x),
        "iterations": max_iterations,
        "converged": False,
        "final_error": float(error),
        "final_function_value": float(func(x)),
        "steps": steps,
        "message": "Maximum iterations reached without convergence"
    }
