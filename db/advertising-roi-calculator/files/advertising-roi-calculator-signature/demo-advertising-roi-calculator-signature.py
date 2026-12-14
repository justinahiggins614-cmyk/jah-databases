"""Demo program for the Advertising ROI Calculator Database (advertising-roi-calculator-signature).
Run: python3 demo-advertising-roi-calculator-signature.py
The calculator computes from the numbers given.
"""
# advertising-roi-calculator-signature record 25: What An Advertising ROI Calculator Is — Worked
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
print("Constants: profit = revenue - advertising cost; return on investment = profit / advertising cost x 100 (percent).")
cost = 1000
revenue = 5000
profit = revenue - cost
roi_pct = profit / cost * 100
print(f"Worked example: advertising cost {cost} and revenue {revenue} — profit {fmt(profit)}, return on investment {fmt(roi_pct)}.")
print(f"Equation: return on investment = {fmt(profit)} / {cost} x 100 = {fmt(roi_pct)}.")
