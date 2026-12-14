"""Demo program for the Fourier Transform Calculator Database (fourier-transform-calculator-signature).
Run: python3 demo-fourier-transform-calculator-signature.py
The calculator computes from the numbers given.
"""
# fourier-transform-calculator-signature record 1: What A Fourier Transform Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
a = 1
A = 2
w = 1
real_part = A * a / (a * a + w * w)
imag_part = -A * w / (a * a + w * w)
magnitude = A / math.sqrt(a * a + w * w)
phase = -math.atan(w / a)
print(f"Worked example: decay rate {a}, amplitude {A}, and frequency {w} — real part {fmt(real_part)}, imaginary part {fmt(imag_part)}, magnitude {fmt(magnitude)}, phase {fmt(phase)}.")
print(f"Equation: magnitude = {A} / sqrt({a}^2 + {w}^2) = {fmt(magnitude)}.")
