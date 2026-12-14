"""Demo program for the Carbon Footprint Calculator Database (carbon-footprint-calculator-signature).
Run: python3 demo-carbon-footprint-calculator-signature.py
The calculator computes from the numbers given.
"""
# carbon-footprint-calculator-signature record 1: What A Carbon Footprint Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
print("Constants: 0.4 kilograms per kilowatt-hour; 5.3 kilograms per therm; 0.404 kilograms per mile.")
def _cfcb(i):
    electricity, gas, miles = i["electricity"], i["gas"], i["miles"]
    total = 0.4 * electricity + 5.3 * gas + 0.404 * miles
    return {"total_kg": total, "total_tonnes": total / 1000.0}, None
electricity = 1000
gas = 50
miles = 1000
res, err = _cfcb({'electricity': electricity, 'gas': gas, 'miles': miles})
total_kg = res['total_kg']
total_tonnes = res['total_tonnes']
print(f"Worked example: electricity {electricity} kilowatt-hours, gas {gas} therms and miles driven {miles} — total carbon dioxide {fmt(total_kg)} kilograms, total carbon dioxide {fmt(total_tonnes)} tonnes.")
print(f"Equation: total carbon dioxide = 0.4 x {electricity} + 5.3 x {gas} + 0.404 x {miles} = {fmt(total_kg)}.")
