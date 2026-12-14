"""Demo program for the Power Calculator Database (power-calculator-signature).
Run: python3 demo-power-calculator-signature.py
The calculator computes from the numbers given.
"""
# power-calculator-signature record 1: What A Power Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
watts = 745.7
kilowatts = watts / 1000
horsepower = watts / 745.7
btu_per_hour = watts * 3.41214
print(f"Worked example: power {watts} watts — kilowatts {fmt(kilowatts)}, horsepower {fmt(horsepower)}, BTU per hour {fmt(btu_per_hour)}.")
print(f"Equation: horsepower = {watts} / 745.7 = {fmt(horsepower)}.")
