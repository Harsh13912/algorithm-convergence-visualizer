# Numerical Methods Visualizer - Backend

Flask API for solving equations using various numerical methods.

## Setup

### Local Development

1. **Create virtual environment:**
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

2. **Install dependencies:**
```bash
pip install -r requirements.txt
```

3. **Run the server:**
```bash
python app.py
```

Server will run on `http://localhost:5000`

## API Endpoints

### 1. Health Check
```
GET /api/health
```

### 2. Get Available Methods
```
GET /api/methods
```

### 3. Solve Equation
```
POST /api/solve
Content-Type: application/json

{
  "equation": "x^3 - 2*x - 5",
  "method": "newton_raphson",
  "tolerance": 0.0001,
  "max_iterations": 50,
  
  // Method-specific parameters:
  // For bisection & regula_falsi:
  "a": 1,
  "b": 3,
  
  // For newton_raphson:
  "x0": 2,
  
  // For secant:
  "x0": 1,
  "x1": 2,
  
  // For iteration:
  "x0": 2
}
```

## Available Methods

1. **Bisection** - Requires `a`, `b` (interval endpoints)
2. **Regula Falsi** - Requires `a`, `b` (interval endpoints)
3. **Newton-Raphson** - Requires `x0` (initial guess)
4. **Secant** - Requires `x0`, `x1` (two initial guesses)
5. **Iteration** - Requires `x0` (initial guess)

## Equation Format

Equations should be in Python/mathematical syntax:
- Use `**` or `^` for exponents: `x**2` or `x^2`
- Use `*` for multiplication: `2*x` (implicit multiplication also supported: `2x`)
- Supported functions: `sin`, `cos`, `tan`, `exp`, `log`, `sqrt`, etc.

Examples:
- `x^3 - 2*x - 5`
- `sin(x) - x/2`
- `exp(x) - 3*x`
- `x**2 - 4`

## Testing with curl

```bash
# Test bisection method
curl -X POST http://localhost:5000/api/solve \
  -H "Content-Type: application/json" \
  -d '{
    "equation": "x^3 - 2*x - 5",
    "method": "bisection",
    "a": 1,
    "b": 3,
    "tolerance": 0.0001,
    "max_iterations": 50
  }'

# Test Newton-Raphson
curl -X POST http://localhost:5000/api/solve \
  -H "Content-Type: application/json" \
  -d '{
    "equation": "x^2 - 4",
    "method": "newton_raphson",
    "x0": 1,
    "tolerance": 0.0001,
    "max_iterations": 50
  }'
```

## Deployment to Render

1. Push code to GitHub
2. Create new Web Service on Render
3. Connect your repository
4. Set build command: `pip install -r requirements.txt`
5. Set start command: `gunicorn app:app`
6. Add `gunicorn` to requirements.txt

## Response Format

```json
{
  "method": "Newton-Raphson Method",
  "root": 2.0946,
  "iterations": 5,
  "converged": true,
  "final_error": 0.00001,
  "final_function_value": 0.000001,
  "steps": [
    {
      "iteration": 1,
      "x": 2.0,
      "f(x)": -1.0,
      "f'(x)": 10.0,
      "x_new": 2.1,
      "error": 0.1
    },
    ...
  ]
}
```
