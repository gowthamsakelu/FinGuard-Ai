# models/ai_recommendations.py

# ✅ Import from models folder, not modules
from models.extra_payment_analysis import calculate_extra_payment_effect

def generate_ai_recommendations(user):
    """
    Generate personalized AI recommendations for a user.
    1. Suggest extra loan payments
    2. Suggest expense adjustments
    3. Show impact on tenure, interest saved, financial score
    """

    recommendations = []

    # 1️⃣ Extra payment suggestions for each loan
    for loan in user.loans:
        if loan.extra_payment > 0:
            effect = calculate_extra_payment_effect({
                "name": loan.name,
                "principal": loan.principal,
                "monthly_rate": loan.annual_rate / 12 / 100,
                "tenure_months": loan.tenure_years * 12
            }, loan.extra_payment)
            
            recommendations.append({
                "action": f"Pay extra ₹{loan.extra_payment} on {loan.name}",
                "new_tenure_months": effect["new_tenure_months"],
                "interest_saved": effect["interest_saved"],
                "financial_score_change": "+5",  # placeholder, can be dynamically updated
                "risk_level_change": "Lower"      # placeholder
            })

    # 2️⃣ Expense reduction suggestion
    if hasattr(user, 'subscriptions') and user.subscriptions > 0.15 * user.income:
        reduced_amount = user.subscriptions - 0.15 * user.income
        recommendations.append({
            "action": f"Reduce subscriptions by ₹{int(reduced_amount)}",
            "new_surplus": user.income - user.expenses + reduced_amount,
            "financial_score_change": "+3",
            "risk_level_change": "Lower"
        })

    return recommendations