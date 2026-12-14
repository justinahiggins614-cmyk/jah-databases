"""Demo program for the Percentage Calculator Database (percentage-calculator-signature).
Run: python3 demo-percentage-calculator-signature.py
"""
def fmt(v):
    import math
    r = math.floor(v * 1000000 + 0.5) / 1000000
    if r == 0: r = 0
    if r == int(r): return str(int(r))
    return f"{r:.6f}".rstrip("0").rstrip(".")
percent = 25
base = 200
result = base * percent / 100
print(f"{fmt(percent)}% of {fmt(base)} = {fmt(result)}")

