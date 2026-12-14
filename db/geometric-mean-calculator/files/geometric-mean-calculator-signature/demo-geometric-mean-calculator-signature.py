"""Demo program for the Geometric Mean Calculator Database (geometric-mean-calculator-signature).
Run: python3 demo-geometric-mean-calculator-signature.py
The calculator computes from the numbers given.
"""
# geometric-mean-calculator-signature record 1: What A Geometric Mean Calculator Is
import math
import statistics
def fmt(v):
    if isinstance(v, list):
        return ", ".join(fmt(x) for x in v)
    return f"{v:.5f}" if isinstance(v, float) else str(v)
values = [4, 9]
geometric_mean = math.prod(values) ** (1 / len(values))
print(f"Worked example: values {fmt(values)} — geometric mean {fmt(geometric_mean)}.")
print(f"Equation: geometric mean = geometric mean of {fmt(values)} = {fmt(geometric_mean)}.")
