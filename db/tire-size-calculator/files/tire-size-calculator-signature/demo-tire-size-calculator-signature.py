"""Demo program for the Tire Size Calculator Database (tire-size-calculator-signature).
Run: python3 demo-tire-size-calculator-signature.py
The calculator computes from the numbers given.
"""
# tire-size-calculator-signature record 25: What A Tire Size Calculator Is — Worked
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
print("Constants: sidewall = width x aspect ratio / 100; overall diameter = rim + 2 x sidewall / 25.4 (inches); circumference = pi x diameter; 25.4 mm = 1 inch.")
width = 205
aspect = 55
rim = 16
side = width * aspect / 100 / 25.4
diameter_in = rim + 2 * side
circumference_in = math.pi * diameter_in
print(f"Worked example: tire width {width}, aspect ratio {aspect} and rim diameter {rim} — overall diameter {fmt(diameter_in)}, circumference {fmt(circumference_in)}.")
print(f"Equation: overall diameter = {rim} + 2 x {width} x {aspect} / 100 / 25.4 = {fmt(diameter_in)}.")
