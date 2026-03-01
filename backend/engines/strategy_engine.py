class StrategyEngine:

    @staticmethod
    def compare_strategies(user, loans):

        # Avalanche: highest interest first
        avalanche_loans = sorted(loans, key=lambda x: x.rate, reverse=True)

        # Snowball: smallest principal first
        snowball_loans = sorted(loans, key=lambda x: x.principal)

        avalanche_result = StrategyEngine._simulate_repayment(avalanche_loans)
        snowball_result = StrategyEngine._simulate_repayment(snowball_loans)

        interest_saved = round(
            avalanche_result["total_interest"] - snowball_result["total_interest"],
            2
        )

        best_strategy = (
            "Snowball"
            if snowball_result["total_interest"] < avalanche_result["total_interest"]
            else "Avalanche"
        )

        return {
            "best_strategy": best_strategy,
            "interest_saved": interest_saved,
            "avalanche_interest": round(avalanche_result["total_interest"], 2),
            "snowball_interest": round(snowball_result["total_interest"], 2),
            "avalanche_months": avalanche_result["months"],
            "snowball_months": snowball_result["months"]
        }

    @staticmethod
    def _simulate_repayment(loans):

        total_interest = 0
        months = 0

        for loan in loans:
            monthly_rate = (loan.rate / 100) / 12
            principal = loan.principal

            # Simple approximation: fixed 12-month payoff
            for _ in range(12):
                interest = principal * monthly_rate
                total_interest += interest
                principal -= principal / 12
                months += 1

        return {
            "total_interest": total_interest,
            "months": months
        }
        