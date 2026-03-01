# models/stock_analysis.py

import random

# ------------------------------
# 1. Calculate current stock portfolio
# ------------------------------
def calculate_stock_portfolio(stocks):
    """
    Calculate current stock portfolio metrics.
    :param stocks: list of dicts [{"symbol": str, "shares": int, "purchase_price": float}]
    :return: list of dicts with current value, profit/loss, % change
    """
    portfolio = []
    for s in stocks:
        # Simulate current market price (for demo, random +/- 20%)
        current_price = s['purchase_price'] * random.uniform(0.8, 1.2)
        total_value = current_price * s['shares']
        pl = total_value - (s['purchase_price'] * s['shares'])
        pl_percent = (pl / (s['purchase_price'] * s['shares'])) * 100

        portfolio.append({
            "symbol": s['symbol'],
            "shares": s['shares'],
            "purchase_price": s['purchase_price'],
            "current_price": round(current_price, 2),
            "total_value": round(total_value, 2),
            "profit_loss": round(pl, 2),
            "profit_loss_percent": round(pl_percent, 2)
        })
    return portfolio


# ------------------------------
# 2. Simulate future stock investment
# ------------------------------
def simulate_stock_investment(symbol, amount, expected_growth=10, years=1):
    """
    Simulate future stock investment based on expected growth.
    :param symbol: str, stock symbol
    :param amount: float, invested amount
    :param expected_growth: annual growth percentage
    :param years: int, number of years
    :return: dict with future value and gains
    """
    future_value = amount * ((1 + expected_growth / 100) ** years)
    gains = future_value - amount

    return {
        "symbol": symbol,
        "invested_amount": round(amount, 2),
        "expected_growth_percent": expected_growth,
        "years": years,
        "future_value": round(future_value, 2),
        "gains": round(gains, 2)
    }


# ------------------------------
# 3. Generate AI recommendations for stocks
# ------------------------------
def generate_stock_ai_recommendations(portfolio):
    """
    Simple AI recommendation engine:
    - If stock is down >10%, suggest hold or buy more
    - If stock is up >15%, suggest partial sell
    """
    recommendations = []
    for stock in portfolio:
        rec = {"symbol": stock['symbol']}
        if stock['profit_loss_percent'] < -10:
            rec['recommendation'] = "Consider buying more or hold for long-term"
        elif stock['profit_loss_percent'] > 15:
            rec['recommendation'] = "Consider partial profit booking"
        else:
            rec['recommendation'] = "Hold position"
        recommendations.append(rec)
    return recommendations