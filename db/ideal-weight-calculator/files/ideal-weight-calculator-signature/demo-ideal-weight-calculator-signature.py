"""Demo program for the Ideal Weight Calculator Database (ideal-weight-calculator-signature).
Run: python3 demo-ideal-weight-calculator-signature.py
The calculator computes from the numbers given.
Informational only — not a diagnosis, not medical advice, no dosing.
"""
# ideal-weight-calculator-signature record 1: What An Ideal Weight Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
height_cm = 175
sex = 0
devine = (50 if sex == 0 else 45.5) + 2.3 * (height_cm / 2.54 - 60)
hamwi = (48 if sex == 0 else 45.5) + 2.7 * (height_cm / 2.54 - 60)
healthy_min = 18.5 * (height_cm / 100) * (height_cm / 100)
healthy_max = 24.9 * (height_cm / 100) * (height_cm / 100)
print(f"Worked example: height {height_cm} cm and sex {sex} — Devine ideal weight {fmt(devine)} kg, Hamwi ideal weight {fmt(hamwi)} kg, healthy range from {fmt(healthy_min)} kg, healthy range to {fmt(healthy_max)} kg.")
print('Equation: Devine ideal weight = 50 + 2.3 x (175 / 2.54 - 60) = 70.46457 kg.')
