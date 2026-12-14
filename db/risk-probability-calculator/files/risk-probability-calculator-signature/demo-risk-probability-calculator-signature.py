"""Demo program for the Risk Probability Calculator Database (risk-probability-calculator-signature).
Run: python3 demo-risk-probability-calculator-signature.py
The calculator computes from the numbers given.
"""
# risk-probability-calculator-signature record 1: What A Risk Probability Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
p = 0.1
n = 10
none = (1 - p) ** n
at_least_one = 1 - none
expected = n * p
print(f"Worked example: probability {p} and trials {n} — at-least-one chance {fmt(at_least_one)}, no-event chance {fmt(none)}, expected count {fmt(expected)}.")
print(f"Equation: at-least-one chance = 1 - (1 - {p})^{n} = {fmt(at_least_one)}.")
