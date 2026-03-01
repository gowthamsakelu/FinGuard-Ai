# models/ai_advisory_agent.py

def generate_final_strategy(user_data, loans_data, goal_data, risk_data):
    """
    Generates a final financial strategy for the user by combining:
    - Loan repayment analysis
    - Extra payment effects
    - Goal planner
    - Risk alerts
    """

    strategy = []

    # Prioritize loans with highest interest rate first (Avalanche)
    loans_sorted = sorted(loans_data, key=lambda x: x['annual_rate'], reverse=True)

    for loan in loans_sorted:
        action = f"Pay extra ₹{loan.get('extra_payment', 0)} on {loan['name']}"
        interest_saved = loan.get('principal', 0) * loan['annual_rate'] / 100  # simple approx
        months_remaining = loan.get('tenure_years', 0) * 12
        strategy.append({
            "action": action,
            "loan_name": loan['name'],
            "interest_saved": round(interest_saved, 2),
            "months_remaining": months_remaining,
            "financial_score_change": "+5",  # simulated impact
            "risk_level_change": "Lower"    # simulated impact
        })

    # Suggest goals to prioritize
    for goal in goal_data:
        if goal.get('goal_name'):
            strategy.append({
                "action": f"Focus on goal: {goal['goal_name']}",
                "goal_name": goal['goal_name'],
                "progress_percent": goal.get('progress_percent', 0),
                "ai_recommendation": goal.get('ai_recommendation', "")
            })

    return strategy