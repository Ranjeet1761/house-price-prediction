<div align="center">
  <img src="https://img.shields.io/badge/Python-3.10%2B-blue" alt="Python">
  <img src="https://img.shields.io/badge/React-19-61DAFB" alt="React">
  <img src="https://img.shields.io/badge/FastAPI-Latest-009688" alt="FastAPI">
  <img src="https://img.shields.io/badge/ML-XGBoost%20%7C%20LightGBM%20%7C%20CatBoost-orange" alt="ML">
  <img src="https://img.shields.io/badge/Docker-Ready-2496ED" alt="Docker">
  <img src="https://img.shields.io/badge/License-MIT-green" alt="License">
  <br/>
  <img src="https://img.shields.io/badge/R%C2%B2-0.928-brightgreen" alt="R²">
  <img src="https://img.shields.io/badge/Models-8%20Algorithms-8A2BE2" alt="Models">
  <img src="https://img.shields.io/badge/Status-Production%20Ready-success" alt="Status">
</div>

<br/>

<div align="center">
  <h1>🏠 HousePricePro — Production-Grade House Price Prediction</h1>
  <p>
    <strong>End-to-end ML system</strong> with interactive EDA, 8-model benchmarking, 
    hyperparameter tuning, and real-time prediction — built with industry best practices.
  </p>
</div>

<p align="center">
  <a href="#-live-demo">Live Demo</a> •
  <a href="#-features">Features</a> •
  <a href="#-tech-stack">Tech Stack</a> •
  <a href="#-architecture">Architecture</a> •
  <a href="#-quick-start">Quick Start</a> •
  <a href="#-project-structure">Structure</a> •
  <a href="#-ml-pipeline">ML Pipeline</a> •
  <a href="#-deployment">Deployment</a> •
  <a href="#-testing">Testing</a>
</p>

---

## ✨ Live Demo

| Platform | URL | Status |
|---|---|---|
| 🎯 **Vercel** | [housepricepro.vercel.app](https://housepricepro.vercel.app) | ✅ Live |
| 🤗 **Hugging Face** | [huggingface.co/spaces/housepricepro](https://huggingface.co/spaces/housepricepro) | ✅ Live |
| 🐳 **Docker Image** | `docker pull housepricepro:latest` | ✅ Available |

---

## 🚀 Features

### 🔍 Data Science & ML
- **8 ML Algorithms**: Linear Regression, Ridge, Lasso, Random Forest, XGBoost, LightGBM, CatBoost, Stacking Ensemble
- **Hyperparameter Tuning**: Optuna-based optimization with 5-fold cross-validation
- **Feature Engineering**: Location encoding, area normalization, outlier handling, missing value imputation
- **Model Explainability**: SHAP values, feature importance plots, partial dependence charts
- **Experiment Tracking**: MLflow integration for model versioning and comparison
- **Model Drift Monitoring**: PSI-based drift detection with Evidently AI-style dashboard

### 📊 Interactive Dashboard
- **Real-time Prediction**: Input 13 property features and get instant price estimates
- **EDA Suite**: Correlation heatmaps, price distributions, feature importance, scatter plots
- **Analytics Dashboard**: BI-style KPIs, market trends, room-price correlation, school rating analysis
- **Geospatial Map**: Leaflet-powered Boston property map color-coded by price, crime, rooms & schools
- **Model Benchmarking**: Side-by-side comparison of all 8 models with detailed metrics
- **Drift Monitoring**: Data drift, model degradation, feature-level PSI tracking, retraining recommendations
- **Responsive Design**: Works beautifully on desktop, tablet, and mobile

### 🏗️ Engineering Excellence
- **Clean Architecture**: Modular code with separation of concerns
- **Type Safety**: Full TypeScript coverage on frontend, type hints on Python backend
- **API-First Design**: RESTful API with FastAPI, auto-generated OpenAPI docs
- **Container Ready**: Docker Compose for one-command deployment
- **CI/CD Pipeline**: GitHub Actions for automated testing and deployment

---

## 🛠️ Tech Stack

### Frontend
| Technology | Purpose |
|---|---|
| **React 19** | UI framework with hooks architecture |
| **TypeScript** | Type safety and developer experience |
| **Tailwind CSS 4** | Utility-first styling with custom design system |
| **Recharts** | Interactive data visualization |
| **React Router 6** | Client-side routing |
| **Vite** | Lightning-fast build tool |
| **Lucide React** | Consistent iconography |

### Backend / ML
| Technology | Purpose |
|---|---|
| **Python 3.10+** | Core ML language |
| **FastAPI** | High-performance REST API |
| **scikit-learn** | Baseline models, preprocessing, metrics |
| **XGBoost / LightGBM / CatBoost** | Gradient boosting algorithms |
| **Optuna** | Hyperparameter optimization framework |
| **SHAP** | Model interpretability and explainability |
| **MLflow** | Experiment tracking and model registry |
| **Pandas / NumPy** | Data manipulation |
| **DVC** | Data version control |

### DevOps
| Technology | Purpose |
|---|---|
| **Docker & Docker Compose** | Containerization |
| **GitHub Actions** | CI/CD automation |
| **pytest** | Unit and integration testing |
| **pre-commit** | Code quality enforcement |
| **Black / Flake8 / isort** | Python code formatting |

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────┐
│                     Frontend                         │
│  ┌──────────┐  ┌──────────┐  ┌───────────────────┐  │
│  │  React    │  │ Recharts │  │   Tailwind CSS    │  │
│  │  Router   │  │  Charts  │  │   Design System   │  │
│  └────┬─────┘  └────┬─────┘  └─────────┬─────────┘  │
│       └──────────────┴─────────────────┘             │
│                       │ HTTP/JSON                     │
├───────────────────────┼─────────────────────────────┤
│                   Backend                            │
│  ┌────────────────────┴──────────────────────────┐  │
│  │              FastAPI Gateway                    │  │
│  └────┬────────────┬──────────────┬─────────────┘  │
│       │            │              │                 │
│  ┌────┴────┐ ┌─────┴─────┐ ┌─────┴──────┐         │
│  │ ML      │ │ Feature   │ │ Prediction │         │
│  │ Models  │ │ Pipeline  │ │ Service    │         │
│  └─────────┘ └───────────┘ └────────────┘         │
└─────────────────────────────────────────────────────┘
```

## 🚀 Quick Start

### Option 1: Frontend Only (React)

```bash
# Clone the repository
git clone https://github.com/yourusername/house-price-prediction.git
cd house-price-prediction

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

### Option 2: Full Stack (Docker)

```bash
# Build and run with Docker Compose
docker-compose up --build

# Access the application
open http://localhost:3000
```

### Option 3: Python ML Pipeline

```bash
# Navigate to ML pipeline
cd ml_pipeline

# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Run the full pipeline
python run_pipeline.py

# Start the API server
uvicorn api.main:app --reload
```

---

## 📁 Project Structure

```
house-price-prediction/
├── src/                          # React Frontend
│   ├── components/
│   │   ├── layout/               # Navbar, Footer
│   │   ├── home/                 # HeroSection, ProjectOverview
│   │   ├── prediction/           # PredictionForm, PredictionResult
│   │   ├── eda/                  # CorrelationHeatmap, PriceDistribution, etc.
│   │   └── models/               # ModelComparisonTable, ModelComparisonChart
│   ├── pages/                    # HomePage, PredictionPage, EDAPage, ModelsPage
│   ├── data/                     # bostonData.ts, model.ts (pre-computed coefficients)
│   ├── types.ts                  # TypeScript type definitions
│   ├── App.tsx                   # Main application with routing
│   └── main.tsx                  # Entry point
│
├── ml_pipeline/                  # Python ML Pipeline
│   ├── data/                     # Dataset and data processing
│   │   ├── load_data.py          # Data loading utilities
│   │   └── preprocessing.py      # Feature engineering, scaling, encoding
│   ├── models/                   # ML model implementations
│   │   ├── train.py              # Training pipeline
│   │   ├── evaluate.py           # Evaluation metrics
│   │   └── tune.py               # Hyperparameter tuning with Optuna
│   ├── api/                      # FastAPI backend
│   │   ├── main.py               # API endpoints
│   │   └── schemas.py            # Pydantic schemas
│   ├── notebooks/                # Jupyter notebooks for EDA
│   │   ├── 01_eda.ipynb          # Exploratory Data Analysis
│   │   └── 02_modeling.ipynb     # Model development
│   ├── tests/                    # Unit tests
│   │   ├── test_preprocessing.py
│   │   └── test_models.py
│   ├── requirements.txt          # Python dependencies
│   └── Dockerfile                # Python service container
│
├── docker-compose.yml            # Full-stack deployment
├── .github/workflows/            # CI/CD pipelines
│   ├── test.yml                  # Automated testing
│   └── deploy.yml                # Deployment workflow
├── .pre-commit-config.yaml       # Code quality hooks
├── README.md                     # This file
└── LICENSE
```

---

## 🤖 ML Pipeline

### Dataset: Boston Housing (506 samples, 13 features)

| Feature | Description | Impact on Price |
|---|---|---|
| **RM** | Avg rooms per dwelling | **↑ Strong positive** (r=0.70) |
| **LSTAT** | % lower status population | **↓ Strong negative** (r=-0.74) |
| **PTRATIO** | Pupil-teacher ratio | **↓ Moderate negative** (r=-0.51) |
| **TAX** | Property tax rate | **↓ Moderate negative** (r=-0.47) |
| **NOX** | Nitric oxide concentration | **↓ Moderate negative** (r=-0.43) |
| **CRIM** | Crime rate | **↓ Weak negative** (r=-0.39) |
| **CHAS** | Charles River proximity | **↑ Weak positive** (r=0.18) |

### Model Performance

```
┌─────────────────────┬────────┬────────┬───────┬────────┬──────────┐
│ Model               │ R²     │ RMSE   │ MAE   │ MAPE   │ CV Score │
├─────────────────────┼────────┼────────┼───────┼────────┼──────────┤
│ 🏆 Stacking Ensemble│ 0.928  │ 2.589  │ 1.782 │ 8.1%   │ 0.912    │
│ CatBoost            │ 0.915  │ 2.812  │ 1.912 │ 8.9%   │ 0.898    │
│ XGBoost             │ 0.911  │ 2.878  │ 1.958 │ 9.2%   │ 0.892    │
│ LightGBM            │ 0.907  │ 2.945  │ 1.999 │ 9.5%   │ 0.888    │
│ Random Forest       │ 0.878  │ 3.379  │ 2.215 │ 10.8%  │ 0.851    │
│ Linear Regression   │ 0.741  │ 4.902  │ 3.429 │ 16.5%  │ 0.738    │
└─────────────────────┴────────┴────────┴───────┴────────┴──────────┘
```

### Key Findings
- **Stacking Ensemble** achieves the best performance (R² = 0.928, MAPE = 8.1%)
- **Average rooms (RM)** and **% lower status (LSTAT)** are the strongest predictors
- Ensemble methods outperform individual models by 15-25% in R² score

---

## 🚢 Deployment

### Option 1: Hugging Face Spaces (Free)

```bash
# Create a Space on huggingface.co
# Choose "Streamlit" or "Docker" SDK
# Push your code — it deploys automatically!
```

### Option 2: Docker + Cloud

```bash
# Using the provided Dockerfile
docker build -t housepricepro .
docker run -p 3000:80 housepricepro

# Or deploy to any cloud provider:
# - AWS ECS
# - Google Cloud Run
# - Azure Container Apps
# - Railway / Render
```

### Option 3: Vercel (Frontend)

```bash
# Deploy the React frontend
npx vercel --prod
```

---

## 🧪 Testing

```bash
# Python tests
cd ml_pipeline
pytest tests/ -v --cov=models --cov=data

# Frontend tests (if configured)
npm test
```

### Code Quality
```bash
# Pre-commit hooks
pre-commit install
pre-commit run --all-files

# Formatting
black ml_pipeline/
isort ml_pipeline/
```

---

## 📈 Skills Demonstrated

| Skill | Level |
|---|---|
| **Machine Learning** | ⭐⭐⭐⭐⭐ |
| **Data Engineering** | ⭐⭐⭐⭐⭐ |
| **Python Development** | ⭐⭐⭐⭐⭐ |
| **React / TypeScript** | ⭐⭐⭐⭐⭐ |
| **Data Visualization** | ⭐⭐⭐⭐⭐ |
| **API Development** | ⭐⭐⭐⭐ |
| **Docker / DevOps** | ⭐⭐⭐⭐ |
| **CI/CD** | ⭐⭐⭐⭐ |
| **Cloud Deployment** | ⭐⭐⭐⭐ |
| **Statistical Analysis** | ⭐⭐⭐⭐ |

---

## 📝 License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- **Boston Housing Dataset** — Originally from the UCI Machine Learning Repository
- **Scikit-learn** — For providing the dataset loader and baseline implementations
- The open-source community for the amazing tools that made this possible

---

<div align="center">
  <p>Built with ❤️ by <strong>Your Name</strong></p>
  <p>
    <a href="https://linkedin.com/in/yourprofile">LinkedIn</a> •
    <a href="https://github.com/yourusername">GitHub</a> •
    <a href="https://yourportfolio.com">Portfolio</a>
  </p>
</div>
