"""Demo program for the Cube Calculator Database (cube-calculator).
Run: python3 demo-cube-calculator.py
The calculator computes from the numbers given.
"""
# cube-calculator record 1: What A Cube Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
s = 2
volume = s ** 3
surface = 6 * s * s
diagonal = s * math.sqrt(3)
print(f"Worked example: side {s} — volume {fmt(volume)}, surface area {fmt(surface)}, space diagonal {fmt(diagonal)}.")
print(f"Equation: volume = {s}^3 = {fmt(volume)}.")
