from fractions import Fraction
import math
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
def vs(v):
    return "[" + ", ".join(fr(a) for a in v) + "]"
def vsl(v):
    return "[" + ", ".join(vs(a) for a in v) + "]"
n=3; a=1; b=2
print("magma Z_" + str(n) + " with addition modulo " + str(n) + ": " + str(a) + " plus " + str(b) + " is " + str((a+b)%n) + ", inside the set")
