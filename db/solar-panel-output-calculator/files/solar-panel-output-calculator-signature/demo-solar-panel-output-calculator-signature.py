"""Demo program for the Solar Panel Output Calculator Database (solar-panel-output-calculator-signature).
Run: python3 demo-solar-panel-output-calculator-signature.py
The calculator computes from the numbers given.
"""
# solar-panel-output-calculator-signature record 1: What A Solar Panel Output Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
w = 400
s = 5
e = 80
daily_kwh = w * s * e / 100 / 1000
monthly_kwh = w * s * e / 100 / 1000 * 30
print(f"Worked example: panel power {w} watts, sun hours {s} per day and efficiency {e} percent — daily energy {fmt(daily_kwh)} kilowatt-hours, monthly energy {fmt(monthly_kwh)} kilowatt-hours.")
print(f"Equation: daily energy = {w} x {s} x {e} / 100 / 1000 = {fmt(daily_kwh)}.")
