"""Demo program for the College Savings Calculator Database (college-savings-calculator-signature).
Run: python3 demo-college-savings-calculator-signature.py
The calculator computes from the numbers given.
"""
# college-savings-calculator-signature record 1: What A College Savings Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
def _cscg(i):
    years, savings, monthly, rate = i["years"], i["savings"], i["monthly"], i["rate"]
    n = int(round(years * 12))
    r = rate / 1200.0
    if r == 0:
        future = savings + monthly * n
    else:
        g = (1.0 + r) ** n
        future = savings * g + monthly * (g - 1.0) / r
    contrib = savings + monthly * n
    return {"future_value": future, "total_contributions": contrib, "growth": future - contrib}, None
years = 10
savings = 5000
monthly = 200
rate = 6
res, err = _cscg({'years': years, 'savings': savings, 'monthly': monthly, 'rate': rate})
future_value = res['future_value']
total_contributions = res['total_contributions']
growth = res['growth']
print(f"Worked example: years until college {years}, savings held {savings} dollars, monthly contribution {monthly} dollars, demo annual return {rate} percent — future value {fmt(future_value)} dollars, total contributions {fmt(total_contributions)} dollars, growth {fmt(growth)} dollars.")
print(f"Equation: future value from savings {savings} and monthly {monthly} = {fmt(future_value)}.")
