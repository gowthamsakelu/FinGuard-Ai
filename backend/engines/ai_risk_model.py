import numpy as np
from sklearn.linear_model import LogisticRegression
from sklearn.preprocessing import StandardScaler


class AIRiskModel:

    def __init__(self):
        self.model = LogisticRegression()
        self.scaler = StandardScaler()
        self.feature_names = ["DTI", "Liquidity", "Surplus Ratio"]
        self._train_model()

    def _generate_synthetic_data(self, n=3000):

        data = []
        labels = []

        for _ in range(n):

            income = np.random.uniform(30000, 150000)
            expenses = np.random.uniform(20000, income * 0.9)
            savings = np.random.uniform(0, 500000)

            total_emi = np.random.uniform(5000, income * 0.6)

            dti = total_emi / income
            liquidity = savings / expenses
            surplus_ratio = (income - expenses) / income

            # Risk scoring logic
            risk_score = (
                dti * 0.5 +
                (1 / (liquidity + 1)) * 0.3 +
                (1 - surplus_ratio) * 0.2
            )

            label = 1 if risk_score > 0.6 else 0

            data.append([dti, liquidity, surplus_ratio])
            labels.append(label)

        return np.array(data), np.array(labels)

    def _train_model(self):

        X, y = self._generate_synthetic_data()
        X_scaled = self.scaler.fit_transform(X)
        self.model.fit(X_scaled, y)

    def predict(self, dti, liquidity, surplus_ratio):

        X = np.array([[dti, liquidity, surplus_ratio]])
        X_scaled = self.scaler.transform(X)

        probability = self.model.predict_proba(X_scaled)[0][1]

        # Explainability using model coefficients
        coefficients = self.model.coef_[0]
        contributions = X_scaled[0] * coefficients

        explanation = dict(
            zip(
                self.feature_names,
                [float(round(val, 4)) for val in contributions]
            )
        )

        return {
            "failure_probability_percent": float(round(probability * 100, 2)),
            "explanation": explanation
        }