"""Demo program for the Structural Calculator Database (structural-calculator-signature).
Run: python3 demo-structural-calculator-signature.py
The calculator computes from the numbers given.
"""
# structural-calculator-signature record 1: What A Structural Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
print("Constants: simply supported beam, uniform load; bending moment = load x span^2 / 8; shear force = load x span / 2.")
load = 10
span = 6
bending_moment = load * span * span / 8
shear_force = load * span / 2
print(f"Worked example: uniform load {load} and span {span} — bending moment {fmt(bending_moment)}, shear force {fmt(shear_force)}.")
print(f"Equation: bending moment = {load} x {span}^2 / 8 = {fmt(bending_moment)}.")
