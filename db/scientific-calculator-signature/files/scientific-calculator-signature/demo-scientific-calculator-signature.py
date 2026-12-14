"""Demo program for the Scientific Calculator Database (scientific-calculator-signature).
Run: python3 demo-scientific-calculator-signature.py
"""
import math
def fmt(v):
    r = math.floor(v * 1000000 + 0.5) / 1000000
    if r == 0: r = 0
    if r == int(r): return str(int(r))
    return f"{r:.6f}".rstrip("0").rstrip(".")
x = 30
result = math.sin(x * math.pi / 180)
print(f"sin({x} degrees) = {fmt(result)}")

