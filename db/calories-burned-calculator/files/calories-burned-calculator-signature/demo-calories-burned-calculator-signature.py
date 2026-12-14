"""Demo program for the Calories Burned Calculator Database (calories-burned-calculator-signature).
Run: python3 demo-calories-burned-calculator-signature.py
The calculator computes from the numbers given.
"""
# calories-burned-calculator-signature record 1: What A Calories Burned Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
weight = 70
met = 8
minutes = 30
calories = met * weight * minutes / 60
per_hour = met * weight
per_minute = per_hour / 60
print(f"Worked example: weight {weight}, MET value {met} and duration {minutes} minutes — calories burned {fmt(calories)}, calories per hour {fmt(per_hour)}, calories per minute {fmt(per_minute)}.")
print(f"Equation: calories burned = MET x weight x minutes / 60 = {fmt(calories)}.")
