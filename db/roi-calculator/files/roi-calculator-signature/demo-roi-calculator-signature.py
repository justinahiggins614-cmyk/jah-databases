"""Demo program for the ROI Calculator Database (roi-calculator-signature).
Run: python3 demo-roi-calculator-signature.py
The calculator computes from the numbers given.
"""
# roi-calculator-signature record 1: What An Return On Investment Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
gain = 15000
cost = 10000
profit = gain - cost
roi_pct = profit / cost * 100
print(f"Worked example: final value {gain}, cost {cost} — profit {fmt(profit)}, return percent {fmt(roi_pct)}.")
print(f"Equation: return = gain {gain} over cost {cost} = {fmt(roi_pct)}.")
