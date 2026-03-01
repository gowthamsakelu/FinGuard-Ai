def simulate_custom_investment(
    principal,
    rate,
    tenure_years,
    compounding="yearly",
    withdraw_now=False
):
    """
    Simulate investment growth and early withdrawal
    """

    if compounding == "monthly":
        n = 12
    elif compounding == "quarterly":
        n = 4
    else:
        n = 1

    # Compound Interest Formula
    future_value = principal * ((1 + (rate / 100) / n) ** (n * tenure_years))
    gains = future_value - principal

    if withdraw_now:
        return {
            "principal": principal,
            "withdraw_now": True,
            "amount_received_now": principal,
            "future_value_if_held": round(future_value, 2),
            "missed_gains": round(gains, 2)
        }

    return {
        "principal": principal,
        "withdraw_now": False,
        "future_value": round(future_value, 2),
        "total_gains": round(gains, 2),
        "rate": rate,
        "tenure_years": tenure_years,
        "compounding": compounding
    }