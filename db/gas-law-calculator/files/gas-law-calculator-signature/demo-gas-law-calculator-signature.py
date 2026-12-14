"""Demo program for the Gas Law Calculator Database (gas-law-calculator-signature).
Run: python3 demo-gas-law-calculator-signature.py
The calculator computes from the numbers given.
"""
# gas-law-calculator-signature record 1: What A Gas Law Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
print("Constants: R = 8.314 J/(mol K); P = n x R x T / V; 1 atmosphere = 101325 pascals.")
n = 1
T = 273.15
V = 0.022414
pressure = n * 8.314 * T / V
pressure_atm = pressure / 101325
print(f"Worked example: moles {n}, temperature {T} and volume {V} — pressure {fmt(pressure)}, pressure in atmospheres {fmt(pressure_atm)}.")
print(f"Equation: pressure = {n} x 8.314 x {T} / {V} = {fmt(pressure)}.")
