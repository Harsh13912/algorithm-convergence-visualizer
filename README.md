# 🎓 Algorithm Convergence Visualizer

An educational web application for visualizing numerical methods convergence in root finding algorithms.

![Project](https://img.shields.io/badge/Type-Educational%20Tool-blue)
![Python](https://img.shields.io/badge/Python-3.12-green)
![React](https://img.shields.io/badge/React-18-blue)
![License](https://img.shields.io/badge/License-MIT-yellow)

## 📋 Project Overview

**Domain:** EdTech Software  
**Technology:** Python (Flask) + React (Vite)  
**Objective:** Convergence Analysis & Algorithm Education  
**Outcome:** Interactive step-by-step visualization tool

## ✨ Features

### Numerical Methods Implemented
- ✅ **Bisection Method** - Interval halving approach
- ✅ **Regula Falsi** - False position method
- ✅ **Newton-Raphson** - Tangent-based method
- ✅ **Secant Method** - Two-point approximation
- ✅ **Fixed Point Iteration** - Successive approximation

### User Features
- 🎯 Custom equation input with validation
- ⚙️ Configurable tolerance and max iterations
- 📊 Real-time convergence visualization
- 📈 Step-by-step iteration tracking
- 🎨 Clean, minimal, modern UI
- 📱 Responsive design

## 🏗️ Architecture

```
┌─────────────────────────────────────────┐
│         Render Deployment               │
│                                         │
│  ┌──────────────┐   ┌───────────────┐ │
│  │   Frontend   │   │    Backend    │ │
│  │   (React)    │──▶│    (Flask)    │ │
│  │   Vite +     │   │   Python +    │ │
│  │   Tailwind   │   │   SymPy       │ │
│  └──────────────┘   └───────────────┘ │
│                                         │
└─────────────────────────────────────────┘
```

## 🚀 Quick Start

### Prerequisites
- Python 3.12+
- Node.js 18+
- npm or yarn

### Backend Setup

```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

Backend runs on `http://localhost:5000`

### Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Frontend runs on `http://localhost:5173`

## 📦 Project Structure

```
numerical-methods-visualizer/
├── backend/
│   ├── algorithms/
│   │   ├── bisection.py
│   │   ├── regula_falsi.py
│   │   ├── newton_raphson.py
│   │   ├── secant.py
│   │   └── iteration.py
│   ├── utils/
│   │   └── equation_parser.py
│   ├── app.py
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── EquationInput.jsx
│   │   │   ├── MethodSelector.jsx
│   │   │   ├── ParameterPanel.jsx
│   │   │   ├── ConvergenceChart.jsx
│   │   │   └── StepTable.jsx
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

## 🌐 Deployment to Render

### Step 1: Prepare Repository
1. Push entire project to GitHub
2. Make sure both `backend` and `frontend` folders are in the repo

### Step 2: Deploy Backend (Web Service)

1. Go to [Render Dashboard](https://dashboard.render.com/)
2. Click **"New +"** → **"Web Service"**
3. Connect your GitHub repository
4. Configure:
   - **Name:** `numerical-methods-backend`
   - **Root Directory:** `backend`
   - **Environment:** `Python 3`
   - **Build Command:** `pip install -r requirements.txt`
   - **Start Command:** `gunicorn app:app`
5. Add to `requirements.txt`:
   ```
   gunicorn==21.2.0
   ```
6. Click **"Create Web Service"**
7. Copy the backend URL (e.g., `https://numerical-methods-backend.onrender.com`)

### Step 3: Deploy Frontend (Static Site)

1. Click **"New +"** → **"Static Site"**
2. Connect same repository
3. Configure:
   - **Name:** `numerical-methods-frontend`
   - **Root Directory:** `frontend`
   - **Build Command:** `npm install && npm run build`
   - **Publish Directory:** `dist`
4. Add Environment Variable:
   - Key: `VITE_API_URL`
   - Value: `https://numerical-methods-backend.onrender.com` (your backend URL)
5. Click **"Create Static Site"**

### Step 4: Update CORS

In `backend/app.py`, update CORS to allow your frontend:

```python
from flask_cors import CORS

app = Flask(__name__)
CORS(app, origins=[
    "http://localhost:5173",  # Local dev
    "https://your-frontend.onrender.com"  # Production
])
```

## 🧪 Testing

### Test Backend API

```bash
# Health check
curl http://localhost:5000/api/health

# Solve equation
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

### Example Equations
- `x^3 - 2*x - 5` (cubic)
- `x^2 - 4` (quadratic)
- `sin(x) - x/2` (transcendental)
- `exp(x) - 3*x` (exponential)

## 📊 API Documentation

### Endpoints

#### `POST /api/solve`
Solve equation using specified method.

**Request:**
```json
{
  "equation": "x^3 - 2*x - 5",
  "method": "newton_raphson",
  "x0": 2,
  "tolerance": 0.0001,
  "max_iterations": 50
}
```

**Response:**
```json
{
  "method": "Newton-Raphson Method",
  "root": 2.094551,
  "iterations": 5,
  "converged": true,
  "final_error": 0.000001,
  "steps": [...]
}
```

## 🎨 UI Customization

The frontend uses Tailwind CSS. To customize:

1. Edit colors in `frontend/tailwind.config.js`
2. Modify gradient in `frontend/src/index.css`
3. Update component styles in respective `.jsx` files

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📝 License

This project is licensed under the MIT License.

## 👨‍💻 Authors

Your Name - Educational Project

## 🙏 Acknowledgments

- Numerical Methods course materials
- React and Flask communities
- Render for free hosting

## 📞 Support

For issues and questions:
- Open an issue on GitHub
- Check documentation in `/backend/README.md` and `/frontend/README.md`

---

**Happy Learning! 🎓**
