"""Demo program for the Irrigation Calculator Database (irrigation-calculator-signature).
Run: python3 demo-irrigation-calculator-signature.py
The calculator computes from the numbers given.
"""
# irrigation-calculator-signature record 1: What An Irrigation Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
print("Constants: 1 mm of water over 1 m^2 = 1 litre; volume in litres = area x depth; volume in cubic metres = litres / 1000.")
area = 1000
depth = 25
volume_litres = area * depth
volume_m3 = volume_litres / 1000
print(f"Worked example: area {area} and water depth {depth} — volume in litres {fmt(volume_litres)}, volume in cubic metres {fmt(volume_m3)}.")
print(f"Equation: volume in litres = {area} x {depth} = {fmt(volume_litres)}.")
