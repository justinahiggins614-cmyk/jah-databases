"""Demo program for the Perimeter Calculator Database (perimeter-calculator-signature).
Run: python3 demo-perimeter-calculator-signature.py
"""
import math
def fmt2(x):
    return str(int(x)) if x == int(x) else '%.2f' % x
l = 12
w = 8
if l < 0 or w < 0:
    print("a length must not be below zero: the input is rejected")
    print("Answer: a rectangle " + str(l) + " by " + str(w) + " is rejected")
else:
    v = 2 * (l + w)
    print("Add the sides and double: 2 * (" + str(l) + " + " + str(w) + ") = " + fmt2(v) + ".")
    print("Answer: Perimeter of a rectangle " + str(l) + " by " + str(w) + " = " + fmt2(v) + " units")

