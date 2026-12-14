"""Demo program for the Paver Calculator Database (paver-calculator-signature).
Run: python3 demo-paver-calculator-signature.py
The calculator computes from the numbers given.
"""
# paver-calculator-signature record 1: What A Paver Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
length = 10
width = 12
paver = 1
area = length * width
pavers = math.ceil(area / paver)
with_waste = math.ceil(area / paver * 1.1)
print(f"Worked example: length {length} feet, width {width} feet and paver area {paver} square feet — area {fmt(area)} square feet, {fmt(pavers)} pavers needed, {fmt(with_waste)} pavers with waste.")
print(f"Equation: pavers = {fmt(area)} / {paver} rounded up = {fmt(pavers)}.")
