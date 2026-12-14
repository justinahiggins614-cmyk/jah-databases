"""Demo program for the Energy Calculator Database (energy-calculator-signature).
Run: python3 demo-energy-calculator-signature.py
The calculator computes from the numbers given.
"""
# energy-calculator-signature record 1: What An Energy Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
joules = 4184
calories = joules / 4.184
kilocalories = joules / 4184
kilowatt_hours = joules / 3600000
btu = joules / 1055.06
print(f"Worked example: energy {joules} joules — calories {fmt(calories)}, kilocalories {fmt(kilocalories)}, kilowatt-hours {fmt(kilowatt_hours)}, BTU {fmt(btu)}.")
print(f"Equation: calories = {joules} / 4.184 = {fmt(calories)}.")
