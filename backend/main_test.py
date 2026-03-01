import sys
import os
import json

# Ensure Python can find models folder
project_root = os.path.dirname(os.path.abspath(__file__))
sys.path.append(project_root)

# Imports
from models.user import User
from models.loan import Loan
from services.financial_service import FinancialService

from models.personalized_tips import generate_tips
from models.risk_alerts import generate_risk_alerts
from models.extra_payment_analysis import calculate_extra_payment_effect
from models.ai_recommendations import generate_ai_recommendations
from models.goal_planner import generate_goal_progress
from models.ai_advisory_agent import generate_final_strategy
from models.custom_investments import simulate_custom_investment
from models.stock_analysis import (
    calculate_stock_portfolio,
    simulate_stock_investment,
    generate_stock_ai_recommendations
)


def run():

    # -------------------------------
    # 1️⃣ Create Loan Objects (IMPORTANT FIX)
    # -------------------------------
    home_loan = Loan(
    "Home Loan",
    2500000,
    8.5,
    20   # tenure in YEARS if your model uses tenure_years
    )

    car_loan = Loan(
    "Car Loan",
    400000,
    9.0,
    5    # tenure in YEARS
    )

    loans = [home_loan, car_loan]

    # -------------------------------
    # 2️⃣ Create User Object
    # -------------------------------
    user = User(
        income=80000,
        expenses=45000,
        savings=200000,
        subscriptions=12000,
        loans=loans,
        stocks=[
            {"symbol": "AAPL", "shares": 10, "purchase_price": 150},
            {"symbol": "TSLA", "shares": 5, "purchase_price": 600},
            {"symbol": "INFY", "shares": 20, "purchase_price": 1200}
        ]
    )

    # Convert Loan objects → dict (for modules that expect dict)
    loan_dicts = [
    {
        "name": l.name,   # ✅ CORRECT
        "principal": l.principal,
        "annual_rate": l.annual_rate,
        "tenure_months": l.tenure_years * 12,
        "extra_payment": l.extra_payment
    }
    for l in loans
    ]
    # -------------------------------
    # 3️⃣ Core Financial Analysis
    # -------------------------------
    result = FinancialService.full_analysis(user, loans)

    # -------------------------------
    # 4️⃣ Personalized Tips
    # -------------------------------
    result['personalized_tips'] = generate_tips(
        user_data=user.__dict__,
        risk_data=result.get('ai_risk_prediction', {}),
        loans=loan_dicts
    )

    # -------------------------------
    # 5️⃣ Risk Alerts
    # -------------------------------
    result['risk_alerts'] = generate_risk_alerts(
        user_data={**user.__dict__, "loans": loan_dicts},
        risk_simulation=result.get('risk_simulation', {})
    )

    # -------------------------------
    # 6️⃣ Extra Payment Analysis
    # -------------------------------
    extra_analysis = []
    for loan in loans:
        extra_analysis.append(
            calculate_extra_payment_effect(
                {
                    "name": loan.name,
                    "principal": loan.principal,
                    "monthly_rate": loan.annual_rate / 12 / 100,
                    "tenure_months": loan.tenure_years * 12
                },
                extra_amount=2000
            )
        )
    result['extra_payment_analysis'] = extra_analysis

    # -------------------------------
    # 7️⃣ AI What-If Recommendations
    # -------------------------------
    result['ai_recommendations'] = generate_ai_recommendations(user)

    # -------------------------------
    # 8️⃣ Goal Planner
    # -------------------------------
    goals = [
        {"goal_name": "Save ₹500,000 in 12 months", "target_amount": 500000, "months": 12},
        {"goal_name": "Pay off Car Loan", "loan_name": "Car Loan", "months": 36}
    ]

    goal_progress = generate_goal_progress(user, goals)
    result['goal_planner'] = goal_progress

    # -------------------------------
    # 9️⃣ AI Final Strategy
    # -------------------------------
    result['ai_final_strategy'] = generate_final_strategy(
        user_data=user.__dict__,
        loans_data=loan_dicts,
        goal_data=goal_progress,
        risk_data=result.get('ai_risk_prediction', {})
    )

    # -------------------------------
    # 🔟 Stock Analysis
    # -------------------------------
    stock_portfolio = calculate_stock_portfolio(user.stocks)

    stock_simulations = [
        simulate_stock_investment(
            symbol=s['symbol'],
            amount=s['purchase_price'] * s['shares'],
            expected_growth=10,
            years=3
        )
        for s in user.stocks
    ]

    result['stocks'] = stock_portfolio
    result['stock_simulations'] = stock_simulations
    result['stock_ai_recommendations'] = generate_stock_ai_recommendations(stock_portfolio)

    # -------------------------------
    # 1️⃣1️⃣ Custom Investment Simulation
    # -------------------------------
    user_custom_investments = [
        {"principal": 50000, "rate": 7, "tenure_years": 5, "compounding": "yearly", "withdraw_now": True},
        {"principal": 30000, "rate": 11, "tenure_years": 3, "compounding": "yearly", "withdraw_now": False}
    ]

    result['custom_investments'] = [
        simulate_custom_investment(
            principal=inv['principal'],
            rate=inv['rate'],
            tenure_years=inv['tenure_years'],
            compounding=inv.get('compounding', 'yearly'),
            withdraw_now=inv.get('withdraw_now', False)
        )
        for inv in user_custom_investments
    ]

    # -------------------------------
    # 🔹 Print Final JSON
    # -------------------------------
    print(json.dumps(result, indent=4))


if __name__ == "__main__":
    run()