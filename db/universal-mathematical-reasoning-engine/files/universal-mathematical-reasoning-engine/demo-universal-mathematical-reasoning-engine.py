"""Demo program for the Universal Mathematical Reasoning Engine Database (universal-mathematical-reasoning-engine).
Run: python3 demo-universal-mathematical-reasoning-engine.py
"""
def _fmt(v):
    if v == int(v):
        return str(int(v))
    return ("%.6f" % v).rstrip("0").rstrip(".")
import math
a = 2
b = 3
root_num = -3
root_den = 2
print("a:", a)
print("b:", b)
print("common factor:", math.gcd(b, a))
print("root numerator:", root_num)
print("root denominator:", root_den)
print("root decimal:", _fmt(-b / a))
print("check a*x + b:", a * (root_num / root_den) + b)
