"""Demo program for the BMI Calculator + Calorie Calculator Mix Database (bmi-calorie-calculator-signature).
Run: python3 demo-bmi-calorie-calculator-signature.py
The calculator computes from the numbers given.
"""
# bmi-calorie-calculator-signature record 1: What A BMI Calculator + Calorie Calculator Mix Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
weight_kg = 70
height_cm = 175
age = 30
sex_code = 1
activity = 1.55
height_m = height_cm / 100
bmi = weight_kg / height_m ** 2
bmr = 10 * weight_kg + 6.25 * height_cm - 5 * age + (5 if sex_code >= 0.5 else -161)
daily_calories = bmr * activity
calories_per_kg = 0.0 if weight_kg == 0 else daily_calories / weight_kg
print(f"Worked example: weight {weight_kg} kilograms, height {height_cm} centimetres, age {age} years, sex code {sex_code} and activity factor {activity} — body mass index {fmt(bmi)}, basal metabolic rate {fmt(bmr)} calories per day, daily calories {fmt(daily_calories)}, calories per kilogram {fmt(calories_per_kg)}.")
print(f"Equation: daily calories = {fmt(bmr)} x {activity} = {fmt(daily_calories)}.")
