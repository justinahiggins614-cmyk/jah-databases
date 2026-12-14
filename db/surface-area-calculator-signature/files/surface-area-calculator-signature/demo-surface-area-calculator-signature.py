"""Demo program for the Surface Area Calculator Database (surface-area-calculator-signature).
Run: python3 demo-surface-area-calculator-signature.py
"""
import math
def fmt2(x):
    return str(int(x)) if x == int(x) else '%.2f' % x
s = 3
if s < 0:
    print("a length must not be below zero: the input is rejected")
    print("Answer: a cube with side " + str(s) + " is rejected")
else:
    a = 6 * s * s
    print("Six faces of " + str(s) + " by " + str(s) + ": 6 * " + str(s) + " * " + str(s) + " = " + fmt2(a) + ".")
    print("Answer: Surface area of a cube with side " + str(s) + " = " + fmt2(a) + " square units")

