"""Demo program for the Time Card Calculator Database (time-card-calculator-signature).
Run: python3 demo-time-card-calculator-signature.py
The calculator computes from the numbers given.
"""
# time-card-calculator-signature record 1: What A Time Card Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
s = 9
e = 17
r = 20
hours = e - s - 0.5
pay = (e - s - 0.5) * r
print(f"Worked example: start hour {s}, end hour {e} and hourly rate {r} dollars — hours worked {fmt(hours)}, pay {fmt(pay)} dollars.")
print(f"Equation: hours = {e} - {s} - 0.5 = {fmt(hours)}.")
