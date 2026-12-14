"""Demo program for the Wind Turbine Calculator Database (wind-turbine-calculator-signature).
Run: python3 demo-wind-turbine-calculator-signature.py
The calculator computes from the numbers given.
"""
# wind-turbine-calculator-signature record 1: What A Wind Turbine Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
d = 80
v = 12
c = 40
swept_area = math.pi * (d / 2) ** 2
power_kw = 0.5 * 1.225 * math.pi * (d / 2) ** 2 * v ** 3 * (c / 100) / 1000
print(f"Worked example: rotor diameter {d} metres, wind speed {v} metres per second and coefficient {c} percent — swept area {fmt(swept_area)} square metres, power {fmt(power_kw)} kilowatts.")
print(f"Equation: power = 0.5 x 1.225 x pi x ({d} / 2)^2 x {v}^3 x {c} / 100 / 1000 = {fmt(power_kw)}.")
