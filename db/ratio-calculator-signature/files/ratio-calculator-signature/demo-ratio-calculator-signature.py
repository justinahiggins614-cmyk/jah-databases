"""Demo program for the Ratio Calculator Database (ratio-calculator-signature).
Run: python3 demo-ratio-calculator-signature.py
"""
import math
def fmt(v):
    r = math.floor(v * 1000000 + 0.5) / 1000000
    if r == 0: r = 0
    if r == int(r): return str(int(r))
    return f"{r:.6f}".rstrip("0").rstrip(".")
a = 6
b = 9
if a == 0 and b == 0:
    print("No answer: a ratio needs at least one part that is not zero")
else:
    g = math.gcd(abs(a), abs(b)) or 1
    sa, sb = a // g, b // g
    print(f"{a}:{b} simplifies to {sa}:{sb} (greatest common divisor {g})")

