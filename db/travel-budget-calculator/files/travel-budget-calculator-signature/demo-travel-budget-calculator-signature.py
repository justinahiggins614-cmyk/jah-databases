"""Demo program for the Travel Budget Calculator Database (travel-budget-calculator-signature).
Run: python3 demo-travel-budget-calculator-signature.py
The calculator computes from the numbers given.
"""
# travel-budget-calculator-signature record 1: What A Travel Budget Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
def _tbtr(i):
    days, daily, transport, lodging = i["days"], i["daily_cost"], i["transport"], i["lodging"]
    daily_total = days * daily
    grand = daily_total + transport + lodging
    per_day = grand / days if days > 0 else 0.0
    return {"daily_total": daily_total, "grand_total": grand,
            "per_day_total": per_day}, None
days = 7
daily_cost = 120
transport = 400
lodging = 800
res, err = _tbtr({'days': days, 'daily_cost': daily_cost, 'transport': transport, 'lodging': lodging})
daily_total = res['daily_total']
grand_total = res['grand_total']
per_day_total = res['per_day_total']
print(f"Worked example: days {days} at {daily_cost} dollars a day, transport {transport} dollars, lodging {lodging} dollars — daily total {fmt(daily_total)} dollars, grand total {fmt(grand_total)} dollars, total per day {fmt(per_day_total)} dollars.")
print(f"Equation: grand total = {days} days x {daily_cost} dollars a day plus {transport} dollars of transport plus {lodging} dollars of lodging = {fmt(grand_total)}.")
