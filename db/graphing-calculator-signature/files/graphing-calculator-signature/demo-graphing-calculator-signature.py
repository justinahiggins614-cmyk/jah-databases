"""Demo program for the Graphing Calculator Database (graphing-calculator-signature).
Run: python3 demo-graphing-calculator-signature.py
"""
import math
def fmt(v):
    r = math.floor(v * 1000000 + 0.5) / 1000000
    if r == 0: r = 0
    if r == int(r): return str(int(r))
    return f"{r:.6f}".rstrip("0").rstrip(".")
m = 2
b = 3
x = 5
points = [(xx, m * xx + b) for xx in range(-5, 6)]
print(f"y = {m}x + {b}: points {points}")
print(f"At x = {x}, y = {fmt(m * x + b)}")

