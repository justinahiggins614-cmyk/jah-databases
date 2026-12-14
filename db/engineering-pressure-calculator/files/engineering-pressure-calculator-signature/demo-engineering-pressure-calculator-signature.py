"""Demo program for the Engineering Pressure Calculator Database (engineering-pressure-calculator-signature).
Run: python3 demo-engineering-pressure-calculator-signature.py
The calculator computes from the numbers given.
"""
# engineering-pressure-calculator-signature record 1: What An Engineering Pressure Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
force_n = 500
area_m2 = 0.25
pressure_pa = force_n / area_m2
pressure_kpa = pressure_pa / 1000
pressure_bar = pressure_pa / 100000
print(f"Worked example: force {force_n} newtons and area {area_m2} square metres — pressure {fmt(pressure_pa)} pascals, pressure {fmt(pressure_kpa)} kilopascals, pressure {fmt(pressure_bar)} bar.")
print(f"Equation: pressure = {force_n} / {area_m2} = {fmt(pressure_pa)}.")
