"""Demo program for the Water Tank Calculator Database (water-tank-calculator-signature).
Run: python3 demo-water-tank-calculator-signature.py
The calculator computes from the numbers given.
"""
# water-tank-calculator-signature record 1: What A Water Tank Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
r = 3
h = 5
volume_cuft = math.pi * r * r * h
gallons = volume_cuft * 7.48052
liters = volume_cuft * 28.3168
print(f"Worked example: radius {r} and height {h} — volume {fmt(volume_cuft)} cubic feet, gallons {fmt(gallons)}, litres {fmt(liters)}.")
print(f"Equation: gallons = pi x {r}^2 x {h} x 7.48052 = {fmt(gallons)}.")
