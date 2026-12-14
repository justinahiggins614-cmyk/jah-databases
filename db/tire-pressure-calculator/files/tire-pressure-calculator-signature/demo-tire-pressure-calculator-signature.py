"""Demo program for the Tire Pressure Calculator Database (tire-pressure-calculator-signature).
Run: python3 demo-tire-pressure-calculator-signature.py
The calculator computes from the numbers given.
"""
# tire-pressure-calculator-signature record 25: What A Tire Pressure Calculator Is — Worked
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
print("Constants: adjusted pressure = starting pressure x new temperature / starting temperature (temperatures in kelvin); pressure change = adjusted pressure - starting pressure.")
P1 = 32
T1 = 293.15
T2 = 273.15
adjusted_pressure = P1 * T2 / T1
pressure_change = adjusted_pressure - P1
print(f"Worked example: starting pressure {P1}, starting temperature {T1} and new temperature {T2} — adjusted pressure {fmt(adjusted_pressure)}, pressure change {fmt(pressure_change)}.")
print(f"Equation: adjusted pressure = {P1} x {T2} / {T1} = {fmt(adjusted_pressure)}.")
