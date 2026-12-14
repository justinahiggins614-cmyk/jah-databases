"""Demo program for the Water Intake Calculator Database (water-intake-calculator-signature).
Run: python3 demo-water-intake-calculator-signature.py
The calculator computes from the numbers given.
Informational only — not a diagnosis, not medical advice, no dosing.
"""
# water-intake-calculator-signature record 1: What A Water Intake Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
weight_kg = 70
ml = weight_kg * 35
litres = ml / 1000
glasses = ml / 250
print(f"Worked example: weight {weight_kg} kg — daily water {fmt(ml)} ml, daily water {fmt(litres)} litres, glasses of water {fmt(glasses)}.")
print('Equation: Daily water = 70 x 35 = 2450 ml.')
