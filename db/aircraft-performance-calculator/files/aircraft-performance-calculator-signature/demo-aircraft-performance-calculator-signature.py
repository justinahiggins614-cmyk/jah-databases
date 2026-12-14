"""Demo program for the Aircraft Performance Calculator Database (aircraft-performance-calculator-signature).
Run: python3 demo-aircraft-performance-calculator-signature.py
The calculator computes from the numbers given.
"""
# aircraft-performance-calculator-signature record 1: What An Aircraft Performance Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
print("Constants: dynamic pressure = 0.5 x air density x airspeed^2; lift = dynamic pressure x wing area x lift coefficient; sea-level air density about 1.225 kg/m^3.")
rho = 1.225
v = 70
S = 20
CL = 1.2
dynamic_pressure = 0.5 * rho * v ** 2
lift = dynamic_pressure * S * CL
print(f"Worked example: air density {rho}, airspeed {v}, wing area {S} and lift coefficient {CL} — dynamic pressure {fmt(dynamic_pressure)}, lift {fmt(lift)}.")
print(f"Equation: lift = {fmt(dynamic_pressure)} x {S} x {CL} = {fmt(lift)}.")
