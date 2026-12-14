"""Demo program for the Body Fat Percentage Calculator Database (body-fat-percentage-calculator-signature).
Run: python3 demo-body-fat-percentage-calculator-signature.py
The calculator computes from the numbers given.
"""
# body-fat-percentage-calculator-signature record 1: What A Body Fat Percentage Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
waist = 90
neck = 40
height = 175
weight = 80
body_fat = 495 / (1.0324 - 0.19077 * math.log10(waist - neck) + 0.15456 * math.log10(height)) - 450
fat_mass = weight * body_fat / 100
lean_mass = weight - fat_mass
print(f"Worked example: waist {waist}, neck {neck}, height {height} and weight {weight} — body fat {fmt(body_fat)} percent, fat mass {fmt(fat_mass)}, lean mass {fmt(lean_mass)}.")
print(f"Equation: body fat = 495 / (1.0324 - 0.19077 x log(waist - neck) + 0.15456 x log(height)) - 450 = {fmt(body_fat)}.")
