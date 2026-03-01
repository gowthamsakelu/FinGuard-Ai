class AmortizationEngine:

    @staticmethod
    def calculate_emi(principal, annual_rate, years):
        monthly_rate = annual_rate / 12 / 100
        months = years * 12

        if monthly_rate == 0:
            return principal / months

        emi = (principal * monthly_rate * (1 + monthly_rate) ** months) / \
              ((1 + monthly_rate) ** months - 1)
        return emi

    @staticmethod
    def generate_schedule(loan, extra_payment=0):
        balance = loan.principal
        monthly_rate = loan.rate / 12 / 100
        emi = AmortizationEngine.calculate_emi(
            loan.principal, loan.rate, loan.years
        )

        month = 0
        total_interest = 0

        while balance > 0:
            month += 1

            interest = balance * monthly_rate
            payment = min(emi + extra_payment, balance + interest)

            principal_paid = payment - interest
            balance -= principal_paid

            total_interest += interest

        return {
            "months": month,
            "total_interest": round(total_interest, 2),
            "emi": round(emi, 2)
        }