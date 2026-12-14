"""Demo program for the Cooking Time Calculator Database (cooking-time-calculator-signature).
Run: python3 demo-cooking-time-calculator-signature.py
The calculator computes from the numbers given.
"""
# cooking-time-calculator-signature record 1: What A Cooking Time Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
weight = 2
rate = 45
minutes = weight * rate
hours = minutes / 60
rest = minutes / 5
print(f"Worked example: weight {weight} kilograms and rate {rate} minutes per kilogram — total minutes {fmt(minutes)}, total hours {fmt(hours)}, resting minutes {fmt(rest)}.")
print(f"Equation: total minutes = {weight} x {rate} = {fmt(minutes)}.")
