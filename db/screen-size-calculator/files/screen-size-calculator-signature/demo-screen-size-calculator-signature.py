"""Demo program for the Screen Size Calculator Database (screen-size-calculator-signature).
Run: python3 demo-screen-size-calculator-signature.py
The calculator computes from the numbers given.
"""
# screen-size-calculator-signature record 1: What A Screen Size Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
def _gcd(a, b):
    a, b = abs(int(a)), abs(int(b))
    while b:
        a, b = b, a % b
    return a
diagonal = 27
rw = 16
rh = 9
width = diagonal * rw / math.sqrt(rw * rw + rh * rh) if math.sqrt(rw * rw + rh * rh) != 0 else 0.0
height = diagonal * rh / math.sqrt(rw * rw + rh * rh) if math.sqrt(rw * rw + rh * rh) != 0 else 0.0
area = width * height
print(f"Worked example: diagonal {diagonal} inches with ratio {rw} to {rh} — width {fmt(width)} inches, height {fmt(height)} inches, area {fmt(area)} square inches.")
print(f"Equation: width = {diagonal} x {rw} / sqrt({rw}^2 + {rh}^2) = {fmt(width)} inches.")
