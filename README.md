# 🍽 Smart Canteen Demand Predictor

> **AI-powered canteen food demand prediction system** — reduce waste, avoid shortages, serve better.

Built with React + Vite, Node.js + Express, Python FastAPI + RandomForestRegressor, and MongoDB.

---

## 📁 Project Structure

```
smart-canteen-demand-predictor/
├── frontend/                     # React + Vite (Port 3000)
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   ├── PredictionCard.jsx
│   │   │   ├── ChartSection.jsx
│   │   │   ├── ThemeToggle.jsx
│   │   │   └── Loader.jsx
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── PredictDemand.jsx
│   │   │   ├── Analytics.jsx
│   │   │   ├── MenuManager.jsx
│   │   │   └── Settings.jsx
│   │   ├── context/
│   │   │   ├── ThemeContext.jsx
│   │   │   └── AuthContext.jsx
│   │   ├── hooks/
│   │   │   ├── useStore.js        (Zustand)
│   │   │   └── usePrediction.js
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   ├── authService.js
│   │   │   ├── predictionService.js
│   │   │   ├── menuService.js
│   │   │   └── analyticsService.js
│   │   └── utils/
│   │       └── helpers.js
├── backend/                      # Node.js + Express (Port 5000)
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── predictionController.js
│   │   ├── menuController.js
│   │   └── analyticsController.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── predictionRoutes.js
│   │   ├── menuRoutes.js
│   │   └── analyticsRoutes.js
│   ├── models/
│   │   ├── User.js
│   │   ├── MenuItem.js
│   │   └── Prediction.js
│   ├── middlewares/
│   │   └── authMiddleware.js
│   └── server.js
├── ml-model/                     # Python FastAPI (Port 8000)
│   ├── train_model.py
│   ├── predict.py
│   ├── ml_api.py
│   ├── dataset.csv
│   └── requirements.txt
├── database/
│   └── seed.js
└── README.md
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Python 3.10+
- MongoDB (local or Atlas)

---

### 1. Clone & Setup

```bash
git clone <repo>
cd smart-canteen-demand-predictor
```

---

### 2. Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
# Edit .env — add your VITE_ANTHROPIC_API_KEY (optional, for Claude AI predictions)
npm run dev
# → http://localhost:3000
```

**Frontend .env variables:**
```
VITE_API_URL=http://localhost:5000
VITE_ML_API_URL=http://localhost:8000
VITE_ANTHROPIC_API_KEY=sk-ant-...   # Optional — enables Claude AI fallback
```

---

### 3. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret
npm run dev
# → http://localhost:5000
```

**Backend .env variables:**
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/smart-canteen
JWT_SECRET=your_super_secret_key_here
JWT_EXPIRES_IN=7d
ML_API_URL=http://localhost:8000
```

---

### 4. ML Model Setup

```bash
cd ml-model
pip install -r requirements.txt

# Train the model (creates model.pkl)
python train_model.py

# Start FastAPI server
uvicorn ml_api:app --host 0.0.0.0 --port 8000 --reload
# → http://localhost:8000
# → Docs: http://localhost:8000/docs
```

---

### 5. Database Seed (Optional)

```bash
cd database
node seed.js
# Creates admin user: admin@canteen.com / admin123
```

---

## 🔌 API Reference

### Node.js Backend (Port 5000)

| Method | Endpoint                | Auth     | Description         |
|--------|-------------------------|----------|---------------------|
| POST   | /api/auth/register      | Public   | Register new user   |
| POST   | /api/auth/login         | Public   | Login               |
| GET    | /api/auth/profile       | JWT      | Get profile         |
| POST   | /api/predict            | Public   | Get AI prediction   |
| GET    | /api/predict/history    | JWT      | Prediction history  |
| GET    | /api/menu               | Public   | Get all menu items  |
| POST   | /api/menu               | JWT      | Add menu item       |
| PUT    | /api/menu/:id           | JWT      | Update item         |
| DELETE | /api/menu/:id           | JWT      | Delete item         |
| GET    | /api/analytics          | Public   | Analytics data      |
| GET    | /api/health             | Public   | Health check        |

### FastAPI ML Server (Port 8000)

| Method | Endpoint           | Description              |
|--------|--------------------|--------------------------|
| GET    | /                  | Server info              |
| GET    | /health            | Health check             |
| POST   | /predict-demand    | AI demand prediction     |
| GET    | /docs              | Interactive Swagger docs |

**Predict demand request:**
```json
{
  "day": "Monday",
  "meal": "Lunch",
  "weather": "Sunny",
  "event": "No"
}
```

**Response:**
```json
{
  "predicted_meals": 432,
  "confidence": "High",
  "confidence_pct": 91,
  "insight": "Lunch on Monday predicted at 432 meals.",
  "tips": ["Prepare 10% buffer stock", "Monitor early service", "Update by 7AM"],
  "breakdown": { "protein": 194, "veg": 151, "dessert": 86 }
}
```

---

## 🎯 Features

| Feature                    | Status |
|----------------------------|--------|
| JWT Authentication         | ✅     |
| AI Demand Prediction       | ✅     |
| RandomForest ML Model      | ✅     |
| Claude AI Fallback         | ✅     |
| Interactive Dashboard      | ✅     |
| Weekly/Monthly Charts      | ✅     |
| Menu CRUD Management       | ✅     |
| Analytics Page             | ✅     |
| Dark/Light Mode            | ✅     |
| Framer Motion Animations   | ✅     |
| Responsive UI              | ✅     |
| MongoDB Integration        | ✅     |

---

## 🌗 Demo Mode

The app works **without any backend or ML server** running:
- Login with any email + password (6+ chars)
- Predictions use Claude AI (if API key set) or built-in fallback
- Menu uses in-memory demo data
- All charts use realistic demo dataset

---

## 📊 ML Model Details

- **Algorithm:** RandomForestRegressor (200 trees)
- **Features:** Day of week, Meal type, Weather, Special event
- **Target:** Meals to be sold (continuous)
- **Training data:** 200+ historical records
- **Accuracy:** ~94% (MAE < 25 meals)
- **Training time:** < 30 seconds

---

## 🛡 Security

- JWT tokens with expiry
- bcrypt password hashing (12 rounds)
- Helmet.js security headers
- CORS protection
- Rate limiting (200 req/15min)

---

## 🏗 Tech Stack

| Layer     | Technology                    |
|-----------|-------------------------------|
| Frontend  | React 18, Vite, Tailwind CSS  |
| Animation | Framer Motion                 |
| Charts    | Recharts                      |
| State     | Zustand + Context API         |
| Backend   | Node.js, Express.js           |
| ML API    | Python, FastAPI               |
| ML Model  | Scikit-learn RandomForest     |
| Database  | MongoDB, Mongoose             |
| Auth      | JWT, bcryptjs                 |
| AI        | Claude (Anthropic)            |

---

*Made with ❤️ for smarter canteens — less waste, better planning.*
"# smart-canteen-demand-predictor" 
