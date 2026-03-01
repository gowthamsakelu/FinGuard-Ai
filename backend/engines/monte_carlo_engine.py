import random


class MonteCarloEngine:

    @staticmethod
    def simulate(user, loans, simulations=5000):

        total_emi = 0
        for loan in loans:
            total_emi += loan.principal * (loan.rate / 100) / 12

        failures = 0

        for _ in range(simulations):

            income = user.income * random.uniform(0.8, 1.1)
            expenses = user.expenses * random.uniform(1.0, 1.3)

            yearly_balance = user.savings + \
                (income - expenses - total_emi) * 12

            if yearly_balance < 0:
                failures += 1

        probability = (failures / simulations) * 100

        return {
            "financial_stress_probability": round(probability, 2),
            "confidence_level": round(100 - probability, 2)
        }