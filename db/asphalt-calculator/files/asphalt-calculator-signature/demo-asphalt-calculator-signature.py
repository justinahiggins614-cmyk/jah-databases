"""Demo program for the Asphalt Calculator Database (asphalt-calculator-signature).
Run: python3 demo-asphalt-calculator-signature.py
The calculator computes from the numbers given.
"""
# asphalt-calculator-signature record 1: What An Asphalt Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
length = 20
width = 10
depth = 3
volume_cuft = length * width * depth / 12.0
volume_cuyd = volume_cuft / 27.0
tons = volume_cuft * 145.0 / 2000.0
print(f"Worked example: length {length}, width {width} and depth {depth} — volume {fmt(volume_cuft)} cubic feet, volume {fmt(volume_cuyd)} cubic yards, tons {fmt(tons)}.")
print(f"Equation: volume in cubic feet = {length} x {width} x {depth} / 12 = {fmt(volume_cuft)}.")
