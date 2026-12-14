"""Demo program for the Emissions Calculator Database (emissions-calculator-signature).
Run: python3 demo-emissions-calculator-signature.py
The calculator computes from the numbers given.
"""
# emissions-calculator-signature record 1: What An Emissions Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
print("Constants: emissions = activity x emission factor (kilograms); tonnes = kilograms / 1000. One tonne is one thousand kilograms.")
activity = 15000
factor = 0.12
emissions_kg = activity * factor
emissions_tonnes = emissions_kg / 1000
print(f"Worked example: activity {activity} and emission factor {factor} — emissions {fmt(emissions_kg)}, emissions in tonnes {fmt(emissions_tonnes)}.")
print(f"Equation: emissions = {activity} x {factor} = {fmt(emissions_kg)}.")
