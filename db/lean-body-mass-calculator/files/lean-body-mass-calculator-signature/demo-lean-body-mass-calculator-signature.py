"""Demo program for the Lean Body Mass Calculator Database (lean-body-mass-calculator-signature).
Run: python3 demo-lean-body-mass-calculator-signature.py
The calculator computes from the numbers given.
Informational only — not a diagnosis, not medical advice, no dosing.
"""
# lean-body-mass-calculator-signature record 1: What A Lean Body Mass Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
weight_kg = 80
height_cm = 180
sex = 0
lbm = 0.407 * weight_kg + 0.267 * height_cm - (19.2 if sex == 0 else 26.5)
fat = weight_kg - lbm
body_fat_pct = 100 * fat / weight_kg
print(f"Worked example: weight {weight_kg} kg, height {height_cm} cm and sex {sex} — lean body mass {fmt(lbm)} kg, body fat mass {fmt(fat)} kg, body fat percentage {fmt(body_fat_pct)} percent.")
print('Equation: Lean body mass = 0.407 x 80 + 0.267 x 180 - 19.2 = 61.42000 kg.')
