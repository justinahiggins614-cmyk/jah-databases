"""Demo program for the Electricity Consumption Calculator Database (electricity-consumption-calculator-signature).
Run: python3 demo-electricity-consumption-calculator-signature.py
The calculator computes from the numbers given.
"""
# electricity-consumption-calculator-signature record 25: What An Electricity Consumption Calculator Is — Worked
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
print("Constants: energy = power x hours / 1000 (kilowatt-hours); cost = energy x rate per kilowatt-hour. One kilowatt is one thousand watts; one kilowatt-hour is one kilowatt for one hour.")
power_watts = 100
hours = 5
rate_per_kwh = 0.15
energy_kwh = power_watts * hours / 1000
cost = energy_kwh * rate_per_kwh
print(f"Worked example: power {power_watts}, hours used {hours} and rate per kilowatt-hour {rate_per_kwh} — energy {fmt(energy_kwh)}, cost {fmt(cost)}.")
print(f"Equation: energy = {power_watts} x {hours} / 1000 = {fmt(energy_kwh)}.")
