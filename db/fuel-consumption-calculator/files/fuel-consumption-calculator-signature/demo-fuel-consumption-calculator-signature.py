"""Demo program for the Fuel Consumption Calculator Database (fuel-consumption-calculator-signature).
Run: python3 demo-fuel-consumption-calculator-signature.py
The calculator computes from the numbers given.
"""
# fuel-consumption-calculator-signature record 25: What A Fuel Consumption Calculator Is — Worked
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
print("Constants: consumption = fuel used / distance x 100 (litres per 100 km); kilometres per litre = distance / fuel used.")
litres = 40
distance = 500
consumption = litres / distance * 100
km_per_litre = distance / litres if litres else 0
print(f"Worked example: fuel used {litres} and distance travelled {distance} — consumption {fmt(consumption)}, kilometres per litre {fmt(km_per_litre)}.")
print(f"Equation: consumption = {litres} / {distance} x 100 = {fmt(consumption)}.")
