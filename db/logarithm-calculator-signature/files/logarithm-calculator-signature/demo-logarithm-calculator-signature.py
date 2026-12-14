"""Demo program for the Logarithm Calculator Database (logarithm-calculator-signature).
Run: python3 demo-logarithm-calculator-signature.py
"""
import math
def fmt(v):
    r = math.floor(v * 1000000 + 0.5) / 1000000
    if r == 0: r = 0
    if r == int(r): return str(int(r))
    return f"{r:.6f}".rstrip("0").rstrip(".")
x = 1000
base = 10
if x <= 0:
    print("No answer: a logarithm needs a number greater than zero")
elif base <= 0 or base == 1:
    print("No answer: a logarithm needs a base greater than zero and not equal to 1")
else:
    result = math.log(x) / math.log(base)
    print(f"log base {fmt(base)} of {fmt(x)} = {fmt(result)}")

