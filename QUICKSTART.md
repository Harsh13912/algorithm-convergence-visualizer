# 🚀 QUICK START GUIDE

## Option 1: Local Development (Recommended to Start)

### Step 1: Backend Setup (5 minutes)
```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
python app.py
```
✅ Backend running on http://localhost:5000

### Step 2: Frontend Setup (5 minutes)
Open a NEW terminal:
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```
✅ Frontend running on http://localhost:5173

### Step 3: Test It!
1. Open http://localhost:5173 in your browser
2. Try equation: `x^3 - 2*x - 5`
3. Select method: Newton-Raphson
4. Set x₀ = 2
5. Click "Solve Equation"
6. See the magic! ✨

---

## Option 2: Deploy to Render (Production)

### Prerequisites
- GitHub account
- Render account (free tier available)

### Step 1: Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourusername/numerical-methods-visualizer.git
git push -u origin main
```

### Step 2: Deploy Backend
1. Go to https://dashboard.render.com/
2. Click "New +" → "Web Service"
3. Connect your GitHub repo
4. Settings:
   - Name: `numerical-methods-backend`
   - Root Directory: `backend`
   - Environment: `Python 3`
   - Build Command: `pip install -r requirements.txt`
   - Start Command: `gunicorn app:app`
5. Click "Create Web Service"
6. **COPY THE URL** (e.g., https://numerical-methods-backend.onrender.com)

### Step 3: Deploy Frontend
1. Click "New +" → "Static Site"
2. Connect same repo
3. Settings:
   - Name: `numerical-methods-frontend`
   - Root Directory: `frontend`
   - Build Command: `npm install && npm run build`
   - Publish Directory: `dist`
4. Environment Variables:
   - Key: `VITE_API_URL`
   - Value: [YOUR BACKEND URL FROM STEP 2]
5. Click "Create Static Site"

### Step 4: Update CORS
In `backend/app.py`, line 6-7, add your frontend URL:
```python
CORS(app, origins=[
    "http://localhost:5173",
    "https://your-frontend-url.onrender.com"  # Add this
])
```

Commit and push:
```bash
git add backend/app.py
git commit -m "Update CORS"
git push
```

Render will auto-redeploy! 🎉

---

## 🧪 Testing

### Test Backend (Terminal)
```bash
# In backend directory with venv activated
python test_api.py
```

### Test Frontend
1. Open browser to http://localhost:5173
2. Enter equation: `x^2 - 4`
3. Try all 5 methods
4. Check convergence charts

---

## 📊 Example Test Cases

| Equation | Method | Initial Values | Expected Root |
|----------|--------|----------------|---------------|
| x² - 4 | Newton-Raphson | x₀ = 1 | 2.0 |
| x³ - 2x - 5 | Bisection | a=1, b=3 | 2.0946 |
| sin(x) - x/2 | Secant | x₀=1, x₁=2 | 1.8955 |
| exp(x) - 3x | Newton-Raphson | x₀=1 | 0.6191 |

---

## 🐛 Troubleshooting

### Backend won't start
- Check Python version: `python --version` (need 3.12+)
- Virtual environment activated? See Step 1
- Missing dependencies? Run `pip install -r requirements.txt`

### Frontend won't start
- Check Node version: `node --version` (need 18+)
- Delete `node_modules`, run `npm install` again
- Port 5173 busy? Kill process or change port in `vite.config.js`

### API connection error
- Backend running? Check http://localhost:5000/api/health
- CORS error? Check `app.py` CORS settings
- Wrong URL in `.env`? Should be `http://localhost:5000`

### Render deployment issues
- Build failing? Check logs in Render dashboard
- 404 errors? Verify Root Directory setting
- Backend timeout? Render free tier spins down after inactivity (first request takes ~30s)

---

## 💡 Pro Tips

1. **Development:** Keep both terminals open side-by-side
2. **Testing:** Use browser DevTools (F12) to see API calls
3. **Debugging:** Check browser console for errors
4. **Performance:** Render free tier is slower than local
5. **Customization:** Edit Tailwind colors in `frontend/tailwind.config.js`

---

## 📞 Need Help?

1. Check main README.md
2. Check backend/README.md
3. Check frontend/README.md
4. Open an issue on GitHub

**You've got this! 🚀**
