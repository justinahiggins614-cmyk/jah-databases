"""Demo program for the Body Surface Area Calculator Database (body-surface-area-calculator-signature).
Run: python3 demo-body-surface-area-calculator-signature.py
The calculator computes from the numbers given.
Informational only — not a diagnosis, not medical advice, no dosing.
"""
# body-surface-area-calculator-signature record 1: What A Body Surface Area Calculator Is
import math
from datetime import date, timedelta
REF_DATE = date(2026, 1, 1)
def dstr(d):
    return (REF_DATE + timedelta(days=int(round(d)))).isoformat()
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
weight = 70
height = 175
bsa = math.sqrt(weight * height / 3600)
dubois = 0.007184 * (height ** 0.725) * (weight ** 0.425)
print(f"Worked example: weight {weight} kilograms and height {height} centimetres — body surface area {fmt(bsa)} square metres (Mosteller), body surface area {fmt(dubois)} square metres (Du Bois).")
print(f"Equation: bsa = sqrt({weight} x {height} / 3600) = {fmt(bsa)}.")
