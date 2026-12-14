"""Demo program for the Gravel Calculator Database (gravel-calculator-signature).
Run: python3 demo-gravel-calculator-signature.py
The calculator computes from the numbers given.
"""
# gravel-calculator-signature record 1: What A Gravel Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
length = 10
width = 10
depth = 4
volume_cuft = length * width * depth / 12.0
volume_cuyd = volume_cuft / 27.0
tons = volume_cuyd * 1.4
print(f"Worked example: length {length}, width {width} and depth {depth} — volume {fmt(volume_cuft)} cubic feet, volume {fmt(volume_cuyd)} cubic yards, tons {fmt(tons)}.")
print(f"Equation: volume in cubic yards = {length} x {width} x {depth} / 12 / 27 = {fmt(volume_cuyd)}.")
