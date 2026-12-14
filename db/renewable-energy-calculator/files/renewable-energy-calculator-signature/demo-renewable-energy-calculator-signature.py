"""Demo program for the Renewable Energy Calculator Database (renewable-energy-calculator-signature).
Run: python3 demo-renewable-energy-calculator-signature.py
The calculator computes from the numbers given.
"""
# renewable-energy-calculator-signature record 1: What A Renewable Energy Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
print("Constants: energy = capacity x hours x capacity factor percent / 100 (kilowatt-hours); homes powered = energy / 30 (one home uses 30 kilowatt-hours a day).")
capacity_kw = 100
hours = 24
factor_pct = 30
energy_kwh = capacity_kw * hours * factor_pct / 100
homes_powered = energy_kwh / 30
print(f"Worked example: capacity {capacity_kw}, hours run {hours} and capacity factor percent {factor_pct} — energy {fmt(energy_kwh)}, homes powered {fmt(homes_powered)}.")
print(f"Equation: energy = {capacity_kw} x {hours} x {factor_pct} / 100 = {fmt(energy_kwh)}.")
