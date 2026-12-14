from fractions import Fraction
import math
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
def vs(v):
    return "[" + ", ".join(fr(a) for a in v) + "]"
def vsl(v):
    return "[" + ", ".join(vs(a) for a in v) + "]"
x=Fraction('1'); y=Fraction('2'); z=Fraction('3'); k=Fraction('2')
print("homogeneous coordinates of " + vs([x, y, z]) + " with scale " + fr(k) + " are " + vs([x*k, y*k, z*k, k]))
