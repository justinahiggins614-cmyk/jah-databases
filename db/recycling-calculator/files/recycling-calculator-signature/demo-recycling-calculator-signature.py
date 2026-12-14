"""Demo program for the Recycling Calculator Database (recycling-calculator-signature).
Run: python3 demo-recycling-calculator-signature.py
The calculator computes from the numbers given.
"""
# recycling-calculator-signature record 1: What A Recycling Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
print("Constants: recycled = waste x recycling percent / 100 (kilograms); landfill = waste - recycled.")
waste_kg = 1000
recycle_pct = 60
recycled_kg = waste_kg * recycle_pct / 100
landfill_kg = waste_kg - recycled_kg
print(f"Worked example: waste {waste_kg} and recycling percent {recycle_pct} — recycled {fmt(recycled_kg)}, landfill {fmt(landfill_kg)}.")
print(f"Equation: recycled = {waste_kg} x {recycle_pct} / 100 = {fmt(recycled_kg)}.")
