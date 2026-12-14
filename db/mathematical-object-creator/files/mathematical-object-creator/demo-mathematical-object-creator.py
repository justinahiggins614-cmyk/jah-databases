from fractions import Fraction
import math
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
def vs(v):
    return "[" + ", ".join(fr(a) for a in v) + "]"
def vsl(v):
    return "[" + ", ".join(vs(a) for a in v) + "]"
n=5; a=3; b=4
print("cyclic group Z_" + str(n) + ": " + str(a) + " plus " + str(b) + " is " + str((a+b)%n) + " and the inverse of " + str(a) + " is " + str((n-a)%n))
