"""Demo program for the Coding Bound Calculator Database (coding-bound-calculator-signature).
Run: python3 demo-coding-bound-calculator-signature.py
The calculator computes from the numbers given.
"""
# coding-bound-calculator-signature record 1: What A Coding Bound Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
q = 2
n = 7
d = 3
deff = min(max(int(d), 1), max(int(n), 1))
error_capability = (deff - 1) // 2
volume = sum(math.comb(int(n), k) * (int(q) - 1) ** k for k in range(error_capability + 1))
singleton_bound = int(q) ** (int(n) - deff + 1)
hamming_bound = int(q) ** int(n) / volume
print(f"Worked example: alphabet size {q}, code length {n} and minimum distance {d} — error capability {fmt(error_capability)}, sphere volume {fmt(volume)}, Singleton bound {fmt(singleton_bound)}, Hamming bound {fmt(hamming_bound)}.")
print(f"Equation: hamming bound = {q}^{n} / volume = {fmt(hamming_bound)}.")
