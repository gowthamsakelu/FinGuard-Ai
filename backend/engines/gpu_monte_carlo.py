import torch


class GPUMonteCarlo:

    @staticmethod
    def simulate(user, loans, simulations=100000):

        device = torch.device("cuda" if torch.cuda.is_available() else "cpu")

        income = torch.tensor(user.income, device=device)
        expenses = torch.tensor(user.expenses, device=device)
        savings = torch.tensor(user.savings, device=device)

        total_emi = sum(
            loan.principal * (loan.rate / 100) / 12 for loan in loans
        )

        total_emi = torch.tensor(total_emi, device=device)

        income_variation = torch.rand(simulations, device=device) * 0.3 + 0.8
        expense_variation = torch.rand(simulations, device=device) * 0.4 + 1.0

        final_balance = savings + (
            income * income_variation -
            expenses * expense_variation -
            total_emi
        ) * 12

        failures = (final_balance < 0).sum().item()

        probability = (failures / simulations) * 100

        return {
            "gpu_simulations": simulations,
            "device_used": str(device),
            "financial_stress_probability": round(probability, 2),
            "confidence_level": round(100 - probability, 2)
        }