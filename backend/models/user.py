class User:
    def __init__(self, income, expenses, savings, loans=None, subscriptions=0,stocks=None):
        self.income = income
        self.expenses = expenses
        self.savings = savings
        self.loans = loans if loans else []
        self.subscriptions = subscriptions
        self.stocks = stocks if stocks else []

    @property
    def surplus(self):
        return self.income - self.expenses

        