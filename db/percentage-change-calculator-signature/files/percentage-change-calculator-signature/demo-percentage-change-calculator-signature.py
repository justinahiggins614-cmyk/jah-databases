"""Demo program for the Percentage Change Calculator Database (percentage-change-calculator-signature).
Run: python3 demo-percentage-change-calculator-signature.py
"""
def fmt(v):
    import math
    r = math.floor(v * 1000000 + 0.5) / 1000000
    if r == 0: r = 0
    if r == int(r): return str(int(r))
    return f"{r:.6f}".rstrip("0").rstrip(".")
old = 100
new = 120
if old == 0:
    print("No answer: a percent change from zero has no answer: the starting value cannot be zero")
else:
    change = (new - old) / old * 100
    print(f"From {fmt(old)} to {fmt(new)}: {fmt(change)} percent")

