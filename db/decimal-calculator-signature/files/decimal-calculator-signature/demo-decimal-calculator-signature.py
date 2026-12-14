"""Demo program for the Decimal Calculator Database (decimal-calculator-signature).
Run: python3 demo-decimal-calculator-signature.py
"""
def fmt(v):
    import math
    r = math.floor(v * 1000000 + 0.5) / 1000000
    if r == 0: r = 0
    if r == int(r): return str(int(r))
    return f"{r:.6f}".rstrip("0").rstrip(".")
a = 0.1
b = 0.2
places = 2
raw = a + b
import math
r = math.floor(raw * 10 ** places + 0.5) / 10 ** places
print(f"{fmt(a)} + {fmt(b)} = {r:.2f} (exact {fmt(raw)})")

