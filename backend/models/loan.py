class Loan:
    def __init__(self, name, principal, annual_rate, tenure_years, extra_payment=0):
        """
        name: str -> Loan name
        principal: float -> Principal amount
        annual_rate: float -> Annual interest rate in %
        tenure_years: int -> Loan tenure in years
        extra_payment: float -> Extra monthly payment
        """
        self.name = name
        self.principal = principal
        self.annual_rate = annual_rate
        self.tenure_years = tenure_years
        self.extra_payment = extra_payment

    # Backward compatibility: old code uses loan.rate
    @property
    def rate(self):
        return self.annual_rate

    # Optional: Monthly rate for calculations
    @property
    def monthly_rate(self):
        return self.annual_rate / 12 / 100