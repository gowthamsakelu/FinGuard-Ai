# models/goal_planner.py

def generate_goal_progress(user, goals):
    """
    user: User object
    goals: list of dicts, each goal has:
        - goal_name
        - target_amount (optional for savings)
        - loan_name (optional for loan payoff)
        - months
    """
    result = []

    for goal in goals:
        if 'target_amount' in goal:  # savings goal
            monthly_required = goal['target_amount'] / goal['months']
            current_progress = user.savings
            progress_percent = min(100, (current_progress / goal['target_amount']) * 100)
            ai_recommendation = f"Increase monthly saving by ₹{max(0, monthly_required - (user.income - user.expenses)):.0f} to achieve goal faster"
            result.append({
                "goal_name": goal['goal_name'],
                "target_amount": goal['target_amount'],
                "months": goal['months'],
                "monthly_saving_required": round(monthly_required, 0),
                "current_progress": current_progress,
                "progress_percent": round(progress_percent, 1),
                "ai_recommendation": ai_recommendation
            })

        elif 'loan_name' in goal:  # loan payoff goal
            loan = next((l for l in user.loans if l.name == goal['loan_name']), None)
            if loan:
                current_balance = loan.principal
                months_remaining = loan.tenure_years * 12
                ai_recommendation = f"Pay extra ₹2000/month to finish in {goal['months']} months"
                result.append({
                    "goal_name": goal['goal_name'],
                    "loan_name": loan.name,
                    "target_amount": 0,
                    "current_balance": current_balance,
                    "months_remaining": months_remaining,
                    "ai_recommendation": ai_recommendation
                })
    return result