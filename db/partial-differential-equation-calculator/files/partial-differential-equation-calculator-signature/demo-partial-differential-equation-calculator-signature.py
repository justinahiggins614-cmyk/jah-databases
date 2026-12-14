"""Demo program for the Partial Differential Equation Calculator Database (partial-differential-equation-calculator-signature).
Run: python3 demo-partial-differential-equation-calculator-signature.py
The calculator computes from the numbers given.
"""
# partial-differential-equation-calculator-signature record 1: What A Partial Differential Equation Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
k = 0.1
L = 2
A = 1
x = 1
t = 1
sine_factor = math.sin(math.pi * x / L)
decay_factor = math.exp(-k * math.pi * math.pi * t / (L * L))
initial_u = A * sine_factor
u_value = initial_u * decay_factor
print(f"Worked example: diffusivity {k}, length {L}, amplitude {A}, position {x} and time {t} — solution {fmt(u_value)}, decay factor {fmt(decay_factor)}, initial value {fmt(initial_u)}, sine factor {fmt(sine_factor)}.")
print(f"Equation: u = {A} x sin(pi x {x} / {L}) x exp(-{k} x pi^2 x {t} / {L}^2) = {fmt(u_value)}.")
