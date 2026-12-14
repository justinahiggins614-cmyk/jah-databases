"""Demo program for the Closing Cost Calculator Database (closing-cost-calculator-signature).
Run: python3 demo-closing-cost-calculator-signature.py
The calculator computes from the numbers given.
"""
# closing-cost-calculator-signature record 1: What A Closing Cost Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
def _ccls(i):
    price, pct, down = i["price"], i["pct"], i["down"]
    closing = price * pct / 100.0
    if price > 0:
        share = down / price * 100.0
    else:
        share = 0.0
    return {"closing_cost": closing, "total_cash": closing + down, "down_percent": share}, None
price = 300000
pct = 3
down = 60000
res, err = _ccls({'price': price, 'pct': pct, 'down': down})
closing_cost = res['closing_cost']
total_cash = res['total_cash']
down_percent = res['down_percent']
print(f"Worked example: price {price} dollars, closing cost percent {pct} percent, down payment {down} dollars — closing cost {fmt(closing_cost)} dollars, total cash needed {fmt(total_cash)} dollars, down payment as a share of the price {fmt(down_percent)} percent.")
print(f"Equation: closing cost = {price} x {pct} over one hundred = {fmt(closing_cost)}.")
