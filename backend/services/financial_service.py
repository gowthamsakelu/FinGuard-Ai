from engines.health_engine import HealthEngine
from engines.strategy_engine import StrategyEngine
from engines.risk_engine import RiskEngine
from engines.ai_risk_model import AIRiskModel


class FinancialService:

    @staticmethod
    def full_analysis(user, loans):

        # 1️⃣ Financial Health Analysis
        health = HealthEngine.calculate(user, loans)

        # 2️⃣ Debt Strategy Optimization
        strategy = StrategyEngine.compare_strategies(user, loans)

        # 3️⃣ Monte Carlo Risk Simulation
        monte = RiskEngine.calculate(user, loans)

        # 4️⃣ AI Risk Prediction (Explainable)
        ai_model = AIRiskModel()

        dti = health["dti_ratio"]
        liquidity = health["liquidity_months"]
        surplus_ratio = user.surplus / user.income

        ai_result = ai_model.predict(dti, liquidity, surplus_ratio)

        # 5️⃣ Final Combined Output
        return {
            "health": health,
            "strategy": strategy,
            "risk_simulation": monte,
            "ai_risk_prediction": ai_result
        }