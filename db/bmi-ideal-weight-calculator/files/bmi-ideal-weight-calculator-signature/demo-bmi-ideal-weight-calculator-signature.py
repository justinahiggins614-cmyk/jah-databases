"""Demo program for the BMI Calculator + Ideal Weight Calculator Mix Database (bmi-ideal-weight-calculator-signature).
Run: python3 demo-bmi-ideal-weight-calculator-signature.py
The calculator computes from the numbers given.
"""
# bmi-ideal-weight-calculator-signature record 1: What A BMI Calculator + Ideal Weight Calculator Mix Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
weight_kg = 70
height_m = 1.75
bmi = weight_kg / height_m ** 2
ideal_low = 18.5 * height_m ** 2
ideal_high = 24.9 * height_m ** 2
print(f"Worked example: weight {weight_kg} kilograms and height {height_m} metres — body mass index {fmt(bmi)}, ideal weight low end {fmt(ideal_low)} kilograms, ideal weight high end {fmt(ideal_high)} kilograms.")
print(f"Equation: body mass index = {weight_kg} / {height_m}^2 = {fmt(bmi)}.")
