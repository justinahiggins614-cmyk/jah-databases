"""Demo program for the Waist-to-Height Ratio Calculator Database (waist-to-height-ratio-calculator-signature).
Run: python3 demo-waist-to-height-ratio-calculator-signature.py
The calculator computes from the numbers given.
Informational only — not a diagnosis, not medical advice, no dosing.
"""
# waist-to-height-ratio-calculator-signature record 1: What A Waist-to-Height Ratio Calculator Is
import math
from datetime import date, timedelta
REF_DATE = date(2026, 1, 1)
def dstr(d):
    return (REF_DATE + timedelta(days=int(round(d)))).isoformat()
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
waist = 80
height = 170
ratio = waist / height
healthy_max = 0.5 * height
excess = max(0.0, waist - healthy_max)
print(f"Worked example: waist {waist} centimetres and height {height} centimetres — ratio {fmt(ratio)}, healthy maximum waist {fmt(healthy_max)} centimetres, excess over healthy {fmt(excess)} centimetres.")
print(f"Equation: ratio = {waist} / {height} = {fmt(ratio)} (healthy below 0.5).")
