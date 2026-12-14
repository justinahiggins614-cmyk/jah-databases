"""Demo program for the Cholesterol Ratio Calculator Database (cholesterol-ratio-calculator-signature).
Run: python3 demo-cholesterol-ratio-calculator-signature.py
The calculator computes from the numbers given.
Informational only — not a diagnosis, not medical advice, no dosing.
"""
# cholesterol-ratio-calculator-signature record 1: What A Cholesterol Ratio Calculator Is
import math
from datetime import date, timedelta
REF_DATE = date(2026, 1, 1)
def dstr(d):
    return (REF_DATE + timedelta(days=int(round(d)))).isoformat()
def _age_parts(birth_day, as_of_day):
    b = REF_DATE + timedelta(days=int(birth_day))
    a = REF_DATE + timedelta(days=int(as_of_day))
    y = a.year - b.year; m = a.month - b.month; d = a.day - b.day
    if d < 0:
        m -= 1
        d += (date(a.year, a.month, 1) - timedelta(days=1)).day
    if m < 0:
        y -= 1; m += 12
    return (y, m, d, int(as_of_day) - int(birth_day))
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
total = 200
hdl = 50
ratio = total / hdl
non_hdl = total - hdl
print(f"Worked example: total cholesterol {total} and HDL cholesterol {hdl} milligrams per decilitre — cholesterol ratio {fmt(ratio)}, non-HDL cholesterol {fmt(non_hdl)} milligrams per decilitre.")
print(f"Equation: ratio = {total} / {hdl} = {fmt(ratio)}.")
