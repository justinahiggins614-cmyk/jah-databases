"""Demo program for the Velocity Calculator Database (velocity-calculator).
Run: python3 demo-velocity-calculator.py
The calculator computes from the numbers given.
"""
# velocity-calculator record 1: What A Velocity Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
d = 100
t = 10
velocity = d / t
per_hour = (d / t) * 3600
print(f"Worked example: distance {d} and time {t} — velocity {fmt(velocity)} metres per second, distance per hour {fmt(per_hour)} metres per hour.")
print(f"Equation: velocity = {d} / {t} = {fmt(velocity)}.")
