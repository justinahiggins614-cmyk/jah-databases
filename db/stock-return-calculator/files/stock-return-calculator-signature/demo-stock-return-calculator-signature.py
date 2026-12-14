"""Demo program for the Stock Return Calculator Database (stock-return-calculator-signature).
Run: python3 demo-stock-return-calculator-signature.py
The calculator computes from the numbers given.
"""
# stock-return-calculator-signature record 1: What A Stock Return Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
buy_price = 50
sell_price = 60
shares = 100
dividends = 200
total_return = (sell_price - buy_price) * shares + dividends
return_pct = total_return / (buy_price * shares) * 100
per_share_gain = sell_price - buy_price + dividends / shares
print(f"Worked example: buy price {buy_price}, sell price {sell_price}, shares {shares} and dividends {dividends} — total return {fmt(total_return)}, return {fmt(return_pct)} percent, gain per share {fmt(per_share_gain)}.")
print(f"Equation: total return = (sell - buy) x shares + dividends = {fmt(total_return)}.")
