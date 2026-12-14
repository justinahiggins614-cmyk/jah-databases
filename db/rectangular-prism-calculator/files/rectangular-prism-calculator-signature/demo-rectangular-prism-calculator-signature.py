"""Demo program for the Rectangular Prism Calculator Database (rectangular-prism-calculator-signature).
Run: python3 demo-rectangular-prism-calculator-signature.py
The calculator computes from the numbers given.
"""
# rectangular-prism-calculator-signature record 1: What A Rectangular Prism Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
l = 3
w = 4
h = 5
volume = l * w * h
surface = 2 * (l * w + l * h + w * h)
diagonal = math.sqrt(l * l + w * w + h * h)
print(f"Worked example: length {l}, width {w} and height {h} — volume {fmt(volume)}, surface area {fmt(surface)}, space diagonal {fmt(diagonal)}.")
print(f"Equation: volume = {l} x {w} x {h} = {fmt(volume)}.")
