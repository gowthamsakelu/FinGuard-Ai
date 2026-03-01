from engines.amortization_engine import AmortizationEngine


class RefinanceEngine:

    @staticmethod
    def analyze(loan, new_rate):

        original = AmortizationEngine.generate_schedule(loan)
        new_loan = loan
        new_loan.rate = new_rate

        refinanced = AmortizationEngine.generate_schedule(new_loan)

        savings = original["total_interest"] - refinanced["total_interest"]

        return {
            "old_interest": original["total_interest"],
            "new_interest": refinanced["total_interest"],
            "interest_saved": round(savings, 2)
        }