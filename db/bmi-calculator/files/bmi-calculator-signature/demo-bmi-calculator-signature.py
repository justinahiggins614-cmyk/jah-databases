"""Demo program for the BMI Calculator Database (bmi-calculator-signature).
Run: python3 demo-bmi-calculator-signature.py
The calculator computes from the numbers given.
"""
# bmi-calculator-signature record 1: What A BMI Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
weight = 70
height = 1.75
bmi = weight / (height * height)
ideal_low = 18.5 * height * height
ideal_high = 24.9 * height * height
print(f"Worked example: weight {weight} and height {height} — BMI {fmt(bmi)}, ideal weight low {fmt(ideal_low)}, ideal weight high {fmt(ideal_high)}.")
print(f"Equation: BMI = weight / height^2 = {fmt(bmi)}.")
