📄 FinGuard AI

AI-Powered Financial Intelligence & Investment Analyzer
A comprehensive financial management system with AI-driven insights, debt strategy optimization, investment growth simulation, and stock/share prediction.
.
🏆 Overview!

FinGuard AI is a next-generation financial intelligence system that empowers users to:

Understand their financial health

Manage loans and debt efficiently

Analyze investments (FDs, Mutual Funds, Custom Investments)

Get AI-powered stock/share predictions

Make data-driven decisions about withdrawals or portfolio adjustments

It combines deterministic calculations, Monte Carlo simulations, and machine learning-based predictions to provide actionable, explainable insights.

💡 Key Features

1️⃣ Financial Health Scoring

Calculates Debt-to-Income (DTI) ratio

Computes Liquidity Months (emergency fund duration)

Generates a Financial Score (0–100)

Classifies Risk Level (Low / Moderate / High)

2️⃣ Debt Strategy Optimizer

Compares Avalanche vs Snowball repayment strategies

Recommends the best strategy

Calculates interest saved and total repayment duration

3️⃣ Monte Carlo Risk Engine

GPU-accelerated simulations (CUDA / AMD ROCm compatible)

Simulates thousands of financial stress scenarios

Outputs financial stress probability and confidence level

Detects device used (CPU/GPU)

4️⃣ AI-Based Failure Prediction

Logistic Regression model predicts probability of financial failure

Provides Explainable AI feature contributions (DTI, liquidity, surplus)

Builds transparent and actionable insights

5️⃣ Investments & Withdrawal Analyzer

Track all investments: FDs, Mutual Funds, Loans, Custom Investments

Display in table or card view with:

Principal, Rate, Tenure, Expected Maturity

Current Value (if withdrawn now)

Future Value (at maturity)

Recommendation: Withdraw Now or Hold

Custom Investments: User inputs principal, rate, tenure → simulate growth

Charts & Visuals: Investment growth over time

AI Suggestions (Optional): Tax-efficient or optimal withdrawal timing

6️⃣ Stock / Share Prediction & Analyzer

Users can add stocks to watchlist

AI predicts BUY / HOLD / SELL recommendations

Shows predicted price, confidence score, and historical trend

Visual line chart for price prediction vs historical price

Optional portfolio integration for real-time alerts and recommendations

🏗 Architecture

1️⃣ Input Layer: User financial data, investments, loans, stock tickers

2️⃣ Processing Layer:

Health Engine → Financial metrics & scoring

Strategy Engine → Debt optimization

Risk Engine → Monte Carlo simulation

AI Risk Model → Failure probability prediction

Investment Engine → Withdrawal analysis & custom investment simulation

Stock Prediction Engine → Stock/share recommendation

3️⃣ Aggregation Layer:

FinancialService orchestrates all engines and returns a unified JSON report

4️⃣ Output Layer:

Financial Health, Debt Strategy, Risk Simulation, AI Risk Prediction, Investment Insights, Stock Recommendations

📊 Example Output
{
  "health": {
    "dti_ratio": 0.22,
    "liquidity_months": 4.44,
    "financial_score": 90,
    "risk_level": "Low"
  },
  "strategy": {
    "best_strategy": "Avalanche",
    "interest_saved": 0.0,
    "avalanche_interest": 137376.93,
    "snowball_interest": 137376.93,
    "avalanche_months": 24,
    "snowball_months": 24
  },
  "risk_simulation": {
    "financial_stress_probability": 0.0,
    "confidence_level": 100.0,
    "device_used": "cpu"
  },
  "ai_risk_prediction": {
    "failure_probability_percent": 0.0,
    "explanation": {
      "DTI": -1.4521,
      "Liquidity": 2.3873,
      "Surplus Ratio": -0.1438
    }
  },
  "investments": [
    {
      "name": "FD - SBI",
      "principal": 100000,
      "current_value": 102000,
      "future_value": 110000,
      "withdraw_now_recommendation": "Hold"
    }
  ],
  "stocks": [
    {
      "ticker": "AAPL",
      "current_price": 175.5,
      "predicted_price": 178.2,
      "recommendation": "HOLD",
      "confidence": 87
    }
  ]
}
🛠 Tech Stack

Backend:

Python 3.9+

PyTorch (GPU / AMD ROCm compatible)

NumPy, Pandas, Scikit-learn

Frontend: (To be developed)

Modern dashboard UI (React / Antigravity / Tailwind)

Interactive charts & tables

Responsive forms for inputs

Optional Deployment:

FastAPI / Flask API

Cloud-ready (AWS / Azure / GCP)

⚡ Special Highlights

AI + Explainable AI → Transparent, actionable predictions

Investment Withdrawal Analyzer → “Withdraw now vs hold” decision

Stock Analyzer & Prediction → BUY / HOLD / SELL recommendations

GPU-Accelerated Monte Carlo Simulation → Fast and scalable

AMD Compatible → Works on AMD GPUs

Judge-ready Dashboard → Clean, professional, scalable design

🔮 Future Scope

Real-time bank transaction ingestion

Personalized financial coaching AI

Creditworthiness scoring

AI-driven investment advisory

Cloud GPU scaling for large-scale simulations

📥 How to Run

Clone the repository:

git clone <repo_url>
cd FinGuard

Install dependencies:

pip install -r requirements.txt

Run backend:

python main_test.py

Frontend (to be developed) will connect via API endpoints to display all modules interactively.

👥 Team

Gowtham Sakelu – Team Lead

ishdeep singh

✅ FinGuard AI is a fully functional, explainable, GPU-ready financial intelligence system, now with Investments + Withdrawal Analyzer + Stock Prediction, ready for hackathon demonstration.
