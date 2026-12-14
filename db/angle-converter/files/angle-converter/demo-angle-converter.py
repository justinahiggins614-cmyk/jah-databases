"""Demo program for the Angle Converter Database (angle-converter).
Run: python3 demo-angle-converter.py
The calculator computes from the numbers given.
"""
# angle-converter record 1: What An Angle Converter Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
deg = 180
radians = deg * math.pi / 180
grads = deg * 10 / 9
turns = deg / 360
print(f"Worked example: angle {deg} degrees — radians {fmt(radians)}, grads {fmt(grads)}, turns {fmt(turns)}.")
print(f"Equation: radians = {deg} x π / 180 = {fmt(radians)}.")
