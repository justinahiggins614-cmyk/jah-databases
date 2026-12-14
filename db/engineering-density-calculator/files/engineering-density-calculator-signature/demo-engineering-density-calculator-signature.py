"""Demo program for the Engineering Density Calculator Database (engineering-density-calculator-signature).
Run: python3 demo-engineering-density-calculator-signature.py
The calculator computes from the numbers given.
"""
# engineering-density-calculator-signature record 1: What An Engineering Density Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
mass_kg = 2.7
volume_m3 = 0.001
density_kg_m3 = mass_kg / volume_m3
density_g_cm3 = density_kg_m3 / 1000
specific_gravity = density_kg_m3 / 1000
print(f"Worked example: mass {mass_kg} kilograms and volume {volume_m3} cubic metres — density {fmt(density_kg_m3)} kilograms per cubic metre, density {fmt(density_g_cm3)} grams per cubic centimetre, specific gravity {fmt(specific_gravity)}.")
print(f"Equation: density = {mass_kg} / {volume_m3} = {fmt(density_kg_m3)}.")
