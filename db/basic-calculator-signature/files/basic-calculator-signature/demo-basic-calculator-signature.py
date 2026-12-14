"""Demo program for the Basic Calculator Database (basic-calculator-signature).
Run: python3 demo-basic-calculator-signature.py
"""
def fmt(v):
    import math
    r = math.floor(v * 1000000 + 0.5) / 1000000
    if r == 0: r = 0
    if r == int(r): return str(int(r))
    return f"{r:.6f}".rstrip("0").rstrip(".")
a = 2
b = 2
result = a + b
print(f"{fmt(a)} + {fmt(b)} = {fmt(result)}")

