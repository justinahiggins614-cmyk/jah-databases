"""Demo program for the Chi-Square Calculator Database (chi-square-calculator-signature).
Run: python3 demo-chi-square-calculator-signature.py
The calculator computes from the numbers given.
"""
# chi-square-calculator-signature record 1: What A Chi-Square Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
o1 = 10
o2 = 20
o3 = 30
e1 = 15
e2 = 20
e3 = 25
chi2 = ((o1 - e1) ** 2) / e1 + ((o2 - e2) ** 2) / e2 + ((o3 - e3) ** 2) / e3
largest = max(((o1 - e1) ** 2) / e1, ((o2 - e2) ** 2) / e2, ((o3 - e3) ** 2) / e3)
total = o1 + o2 + o3
print(f"Worked example: observed {o1}, {o2}, {o3} and expected {e1}, {e2}, {e3} — chi-square statistic {fmt(chi2)}, largest contribution {fmt(largest)}, total observed {fmt(total)}.")
print(f"Equation: chi-square = sum of (observed minus expected) squared over expected = {fmt(chi2)}.")
