class HealthEngine:

    @staticmethod
    def calculate(user, loans):

        total_emi = sum(
            loan.principal * (loan.annual_rate / 100) / 12
            for loan in loans
        )

        # Debt-to-Income Ratio
        dti_ratio = round(total_emi / user.income, 2)

        # Liquidity (months you can survive without income)
        liquidity_months = round(user.savings / user.expenses, 2)

        # Financial Score (simple scoring logic)
        score = 100

        if dti_ratio > 0.4:
            score -= 30
        elif dti_ratio > 0.25:
            score -= 15

        if liquidity_months < 3:
            score -= 25
        elif liquidity_months < 6:
            score -= 10

        if user.surplus < 0:
            score -= 30

        # Risk Level
        if score >= 75:
            risk_level = "Low"
        elif score >= 50:
            risk_level = "Moderate"
        else:
            risk_level = "High"

        return {
            "dti_ratio": dti_ratio,
            "liquidity_months": liquidity_months,
            "financial_score": score,
            "risk_level": risk_level
        }