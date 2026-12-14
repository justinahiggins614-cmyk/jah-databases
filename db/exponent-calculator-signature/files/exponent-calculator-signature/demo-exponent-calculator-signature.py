"""Demo program for the Exponent Calculator Database (exponent-calculator-signature).
Run: python3 demo-exponent-calculator-signature.py
"""
def fmt(v):
    import math
    r = math.floor(v * 1000000 + 0.5) / 1000000
    if r == 0: r = 0
    if r == int(r): return str(int(r))
    return f"{r:.6f}".rstrip("0").rstrip(".")
base = 2
exp = 10
if base == 0 and exp == 0:
    print("No answer: 0 to the power 0 is undefined")
elif base == 0 and exp < 0:
    print("No answer: 0 to a negative power is undefined")
else:
    result = base ** exp
    print(f"{fmt(base)} to the power {fmt(exp)} = {fmt(result)}")

