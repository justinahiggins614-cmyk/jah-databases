"""Demo program for the Aspect Ratio Calculator Database (aspect-ratio-calculator-signature).
Run: python3 demo-aspect-ratio-calculator-signature.py
The calculator computes from the numbers given.
"""
# aspect-ratio-calculator-signature record 1: What An Aspect Ratio Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
def _gcd(a, b):
    a, b = abs(int(a)), abs(int(b))
    while b:
        a, b = b, a % b
    return a
w = 16
h = 9
ratio_w = 0 if (w == 0 and h == 0) else (w // _gcd(w, h) if (float(w).is_integer() and float(h).is_integer()) else w)
ratio_h = 0 if (w == 0 and h == 0) else (h // _gcd(w, h) if (float(w).is_integer() and float(h).is_integer()) else h)
decimal = w / h if h != 0 else 0.0
diagonal = math.hypot(w, h)
area = w * h
print(f"Worked example: width {w} and height {h} — reduced ratio width {fmt(ratio_w)}, reduced ratio height {fmt(ratio_h)}, decimal ratio {fmt(decimal)}, diagonal {fmt(diagonal)}, area {fmt(area)}.")
print(f"Equation: decimal ratio = {w} / {h} = {fmt(decimal)}.")
