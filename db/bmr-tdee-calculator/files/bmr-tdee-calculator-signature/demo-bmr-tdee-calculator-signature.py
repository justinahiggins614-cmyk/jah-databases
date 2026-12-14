"""Demo program for the BMR Calculator + TDEE Calculator Mix Database (bmr-tdee-calculator-signature).
Run: python3 demo-bmr-tdee-calculator-signature.py
The calculator computes from the numbers given.
"""
# bmr-tdee-calculator-signature record 1: What A BMR Calculator + TDEE Calculator Mix Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
weight_kg = 70
height_cm = 175
age_years = 30
sex = 1
activity = 1.55
sex_adjustment = 5 if sex == 1 else -161
bmr = 10 * weight_kg + 6.25 * height_cm - 5 * age_years + sex_adjustment
tdee = bmr * activity
print(f"Worked example: weight {weight_kg} kilograms, height {height_cm} centimetres, age {age_years} years, sex code {sex} and activity factor {activity} — sex adjustment {fmt(sex_adjustment)}, basal metabolic rate {fmt(bmr)}, total daily energy expenditure {fmt(tdee)}.")
print(f"Equation: bmr = 10 x {weight_kg} + 6.25 x {height_cm} - 5 x {age_years} + {fmt(sex_adjustment)} = {fmt(bmr)}.")
