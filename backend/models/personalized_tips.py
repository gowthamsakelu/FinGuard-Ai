def generate_tips(user_data, risk_data, loans):
    """
    Generate personalized financial tips.
    loans: list of dicts
    """
    tips = []

    for loan in loans:
        extra = loan.get('extra_payment', 0)
        if extra > 0:
            tips.append(f"Paying extra ₹{extra} on {loan['name']} will reduce interest and tenure.")

    # ...existing logic for other tips

    return tips