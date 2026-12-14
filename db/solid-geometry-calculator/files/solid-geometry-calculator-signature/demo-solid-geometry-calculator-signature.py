"""Demo program for the Solid Geometry Calculator Database (solid-geometry-calculator-signature).
Run: python3 demo-solid-geometry-calculator-signature.py
The calculator computes from the numbers given.
"""
# solid-geometry-calculator-signature record 1: What A Solid Geometry Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
l = 3
w = 4
h = 5
volume = l * w * h
surface_area = 2 * (l * w + l * h + w * h)
space_diagonal = math.sqrt(l * l + w * w + h * h)
lateral_area = 2 * h * (l + w)
print(f"Worked example: box of length {l}, width {w}, and height {h} — volume {fmt(volume)}, surface area {fmt(surface_area)}, space diagonal {fmt(space_diagonal)}, lateral area {fmt(lateral_area)}.")
print(f"Equation: volume = {l} x {w} x {h} = {fmt(volume)}.")
