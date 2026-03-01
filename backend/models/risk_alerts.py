# modules/risk_alerts.py

def generate_risk_alerts(user_data, risk_simulation):
    """
    Generate alerts for the user if any financial risk thresholds are exceeded
    """
    alerts = []

    total_loans = sum([loan.get('principal', 0) for loan in user_data.get('loans', [])])
    income = user_data.get('income', 0)
    expenses = user_data.get('expenses', 0)
    savings = user_data.get('savings', 0)
    
    # Debt-to-Income ratio
    if income > 0:
        dti_ratio = total_loans / income
        if dti_ratio > 0.4:
            alerts.append(f"High debt-to-income ratio: {dti_ratio:.2%}")
    
    # Missed payment probability from simulation
    missed_prob = risk_simulation.get('missed_payment_prob', 0)
    if missed_prob > 0.2:
        alerts.append("You may miss a loan payment next month. Adjust cash flow.")
    
    # Emergency fund coverage
    monthly_expense = expenses if expenses > 0 else 1
    if savings < 1.5 * monthly_expense:
        alerts.append(f"Emergency fund coverage low: less than 1.5 months ({savings}/{monthly_expense:.0f})")
    
    return alerts