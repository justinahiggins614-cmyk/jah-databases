"""Demo program for the BTU Calculator Database (btu-calculator-signature).
Run: python3 demo-btu-calculator-signature.py
The calculator computes from the numbers given.
"""
# btu-calculator-signature record 1: What A BTU Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
length = 12
width = 10
area = length * width
btu_cooling = area * 20.0
btu_heating = area * 40.0
print(f"Worked example: length {length} and width {width} — area {fmt(area)}, cooling BTU {fmt(btu_cooling)}, heating BTU {fmt(btu_heating)}.")
print(f"Equation: cooling BTU = {length} x {width} x 20 = {fmt(btu_cooling)}.")
