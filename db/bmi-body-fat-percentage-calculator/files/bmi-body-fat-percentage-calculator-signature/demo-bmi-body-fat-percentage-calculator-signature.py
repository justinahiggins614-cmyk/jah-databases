"""Demo program for the BMI Calculator + Body Fat Percentage Calculator Mix Database (bmi-body-fat-percentage-calculator-signature).
Run: python3 demo-bmi-body-fat-percentage-calculator-signature.py
The calculator computes from the numbers given.
"""
# bmi-body-fat-percentage-calculator-signature record 1: What A BMI Calculator + Body Fat Percentage Calculator Mix Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
weight_kg = 70
height_m = 1.75
age = 30
sex_code = 1
bmi = weight_kg / height_m ** 2
body_fat_percent = max(0.0, 1.20 * bmi + 0.23 * age - 10.8 * (1 if sex_code >= 0.5 else 0) - 5.4)
fat_mass_kg = body_fat_percent / 100 * weight_kg
lean_mass_kg = weight_kg - fat_mass_kg
print(f"Worked example: weight {weight_kg} kilograms, height {height_m} metres, age {age} years and sex code {sex_code} — body mass index {fmt(bmi)}, body fat {fmt(body_fat_percent)} percent, fat mass {fmt(fat_mass_kg)} kilograms, lean mass {fmt(lean_mass_kg)} kilograms.")
print(f"Equation: body mass index = {weight_kg} / {height_m}^2 = {fmt(bmi)}.")
