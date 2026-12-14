"""Demo program for the Mulch Calculator Database (mulch-calculator-signature).
Run: python3 demo-mulch-calculator-signature.py
The calculator computes from the numbers given.
"""
# mulch-calculator-signature record 1: What A Mulch Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
length = 10
width = 4
depth = 3
volume_cuft = length * width * depth / 12.0
volume_cuyd = volume_cuft / 27.0
bags = volume_cuft / 2.0
print(f"Worked example: length {length}, width {width} and depth {depth} — volume {fmt(volume_cuft)} cubic feet, volume {fmt(volume_cuyd)} cubic yards, bags {fmt(bags)}.")
print(f"Equation: bags = {length} x {width} x {depth} / 12 / 2 = {fmt(bags)}.")
