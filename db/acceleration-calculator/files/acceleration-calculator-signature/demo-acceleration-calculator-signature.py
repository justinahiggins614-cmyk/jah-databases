"""Demo program for the Acceleration Calculator Database (acceleration-calculator-signature).
Run: python3 demo-acceleration-calculator-signature.py
The calculator computes from the numbers given.
"""
# acceleration-calculator-signature record 1: What An Acceleration Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
v0 = 0
v1 = 10
t = 2
acceleration = (v1 - v0) / t
delta_v = v1 - v0
print(f"Worked example: initial velocity {v0}, final velocity {v1} and time {t} — acceleration {fmt(acceleration)} metres per second squared, change in velocity {fmt(delta_v)} metres per second.")
print(f"Equation: acceleration = ({v1} - {v0}) / {t} = {fmt(acceleration)}.")
