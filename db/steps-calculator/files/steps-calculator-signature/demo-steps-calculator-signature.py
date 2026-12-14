"""Demo program for the Steps Calculator Database (steps-calculator-signature).
Run: python3 demo-steps-calculator-signature.py
The calculator computes from the numbers given.
Informational only — not a diagnosis, not medical advice, no dosing.
"""
# steps-calculator-signature record 1: What A Steps Calculator Is
import math
from datetime import date, timedelta
REF_DATE = date(2026, 1, 1)
def dstr(d):
    return (REF_DATE + timedelta(days=int(round(d)))).isoformat()
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
steps = 10000
stride = 76
weight = 70
distance_km = steps * stride / 100000
distance_miles = distance_km * 0.621371
calories = 0.53 * weight * distance_km
print(f"Worked example: {steps} steps of {stride} centimetres at {weight} kilograms — distance {fmt(distance_km)} kilometres, distance {fmt(distance_miles)} miles, calories burned {fmt(calories)}.")
print(f"Equation: distance = {steps} x {stride} centimetres = {fmt(distance_km)} kilometres; calories 0.53 a kilogram a kilometre.")
