# modules/extra_payment_analysis.py

def calculate_extra_payment_effect(loan, extra_amount):
    """
    Analyze the effect of extra payment on loan: new tenure, interest saved
    loan = {
        "name": str,
        "principal": float,
        "monthly_rate": float,
        "tenure_months": int
    }
    """
    P = loan['principal']
    r = loan['monthly_rate']
    n = loan['tenure_months']

    # Original EMI formula
    emi = P * r * ((1 + r)**n) / ((1 + r)**n - 1)

    remaining_principal = P
    months = 0
    total_interest = 0

    while remaining_principal > 0:
        interest = remaining_principal * r
        principal_paid = emi + extra_amount - interest
        remaining_principal -= principal_paid
        total_interest += interest
        months += 1

        if months > n*2:  # Safety break
            break

    interest_saved = emi*n - total_interest
    if interest_saved < 0: interest_saved = 0

    return {
        "loan_name": loan['name'],
        "original_tenure_months": n,
        "new_tenure_months": months,
        "interest_saved": round(interest_saved, 2),
        "monthly_extra_amount": extra_amount
    }