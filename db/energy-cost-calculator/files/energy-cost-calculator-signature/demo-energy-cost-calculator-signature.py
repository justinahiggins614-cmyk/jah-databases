"""Demo program for the Energy Cost Calculator Database (energy-cost-calculator-signature).
Run: python3 demo-energy-cost-calculator-signature.py
The calculator computes from the numbers given.
"""
# energy-cost-calculator-signature record 25: What An Energy Cost Calculator Is — Second Set
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
p = 2.25
h = 6
r = 0.22
energy_kwh = p * h
cost = p * h * r
print(f"Worked example: power {p} kilowatts, hours {h} and rate {r} dollars per kilowatt-hour — energy {fmt(energy_kwh)} kilowatt-hours, cost {fmt(cost)} dollars.")
print(f"Equation: energy = {p} x {h} = {fmt(energy_kwh)}.")
