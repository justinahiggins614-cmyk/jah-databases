"""Demo program for the Discrete Fourier Transform Calculator Database (discrete-fourier-transform-calculator-signature).
Run: python3 demo-discrete-fourier-transform-calculator-signature.py
The calculator computes from the numbers given.
"""
# discrete-fourier-transform-calculator-signature record 1: What A Discrete Fourier Transform Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
x0 = 1
x1 = 2
x2 = 3
x3 = 4
x0_sum = x0 + x1 + x2 + x3
x1_real = x0 - x2
x1_imag = x3 - x1
x2_val = x0 - x1 + x2 - x3
x1_mag = math.sqrt(x1_real * x1_real + x1_imag * x1_imag)
print(f"Worked example: sequence [{x0}, {x1}, {x2}, {x3}] — zero-frequency value {fmt(x0_sum)}, first real part {fmt(x1_real)}, first imaginary part {fmt(x1_imag)}, second value {fmt(x2_val)}, first magnitude {fmt(x1_mag)}.")
print(f"Equation: first real part = {x0} - {x2} = {fmt(x1_real)}.")
