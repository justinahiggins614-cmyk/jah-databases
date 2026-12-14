"""Demo program for the Volume Calculator Database (volume-calculator-signature).
Run: python3 demo-volume-calculator-signature.py
"""
import math
def fmt2(x):
    return str(int(x)) if x == int(x) else '%.2f' % x
s = 3
if s < 0:
    print("a length must not be below zero: the input is rejected")
    print("Answer: a cube with side " + str(s) + " is rejected")
else:
    v = s ** 3
    print("Cube the side: " + str(s) + " * " + str(s) + " * " + str(s) + " = " + fmt2(v) + ".")
    print("Answer: Volume of a cube with side " + str(s) + " = " + fmt2(v) + " cubic units")

