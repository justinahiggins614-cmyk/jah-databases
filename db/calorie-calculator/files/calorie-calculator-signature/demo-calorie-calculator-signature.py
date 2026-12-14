"""Demo program for the Calorie Calculator Database (calorie-calculator-signature).
Run: python3 demo-calorie-calculator-signature.py
The calculator computes from the numbers given.
"""
# calorie-calculator-signature record 1: What A Calorie Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
weight = 70
height_cm = 175
age = 30
activity = 1.55
bmr = 10 * weight + 6.25 * height_cm - 5 * age + 5
daily_calories = bmr * activity
weekly_calories = daily_calories * 7
print(f"Worked example: weight {weight}, height {height_cm}, age {age} and activity factor {activity} — BMR {fmt(bmr)}, daily calories {fmt(daily_calories)}, weekly calories {fmt(weekly_calories)}.")
print(f"Equation: daily calories = BMR x activity factor = {fmt(daily_calories)}.")
