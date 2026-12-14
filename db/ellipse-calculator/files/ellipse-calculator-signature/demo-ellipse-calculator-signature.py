"""Demo program for the Ellipse Calculator Database (ellipse-calculator-signature).
Run: python3 demo-ellipse-calculator-signature.py
The calculator computes from the numbers given.
"""
# ellipse-calculator-signature record 1: What An Ellipse Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
a = 3
b = 2
area = math.pi * a * b
perimeter = math.pi * (3 * (a + b) - math.sqrt((3 * a + b) * (a + 3 * b)))
eccentricity = math.sqrt(1 - (min(a, b) / max(a, b)) ** 2)
print(f"Worked example: semi-axes {a} and {b} — area {fmt(area)}, perimeter {fmt(perimeter)}, eccentricity {fmt(eccentricity)}.")
print(f"Equation: area = pi x {a} x {b} = {fmt(area)}.")
