"""Demo program for the Proportion Calculator Database (proportion-calculator-signature).
Run: python3 demo-proportion-calculator-signature.py
"""
def fmt(v):
    import math
    r = math.floor(v * 1000000 + 0.5) / 1000000
    if r == 0: r = 0
    if r == int(r): return str(int(r))
    return f"{r:.6f}".rstrip("0").rstrip(".")
a = 1
b = 2
c = 10
if b == 0:
    print("No answer: cannot solve: the second number cannot be zero")
else:
    x = a * c / b
    print(f"{fmt(a)}/{fmt(b)} = x/{fmt(c)}, so x = {fmt(x)}")

