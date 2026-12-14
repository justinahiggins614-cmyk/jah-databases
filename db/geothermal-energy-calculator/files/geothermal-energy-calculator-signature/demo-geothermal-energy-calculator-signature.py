"""Demo program for the Geothermal Energy Calculator Database (geothermal-energy-calculator-signature).
Run: python3 demo-geothermal-energy-calculator-signature.py
The calculator computes from the numbers given.
"""
# geothermal-energy-calculator-signature record 1: What A Geothermal Energy Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
m = 10
c = 4.186
t = 50
power_kw = m * c * t
energy_mwh_day = m * c * t * 24 / 1000
print(f"Worked example: mass flow {m} kilograms per second, specific heat {c} and temperature difference {t} degrees — thermal power {fmt(power_kw)} kilowatts, daily energy {fmt(energy_mwh_day)} megawatt-hours.")
print(f"Equation: power = {m} x {c} x {t} = {fmt(power_kw)}.")
