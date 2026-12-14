"""Demo program for the Harmonic Mean Calculator Database (harmonic-mean-calculator-signature).
Run: python3 demo-harmonic-mean-calculator-signature.py
The calculator computes from the numbers given.
"""
# harmonic-mean-calculator-signature record 1: What A Harmonic Mean Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
values = [1, 2, 4]
harmonic_mean = len(values) / sum(1.0 / v for v in values)
print(f"Worked example: values {values} — harmonic mean {fmt(harmonic_mean)}.")
print(f"Equation: harmonic mean = count / sum of reciprocals = {fmt(harmonic_mean)}.")
