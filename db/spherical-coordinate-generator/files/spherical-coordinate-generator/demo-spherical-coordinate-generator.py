from fractions import Fraction
import math
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
def vs(v):
    return "[" + ", ".join(fr(a) for a in v) + "]"
def vsl(v):
    return "[" + ", ".join(vs(a) for a in v) + "]"
x=3; y=4; z=0
s=x*x+y*y+z*z; r=math.isqrt(s); assert r*r==s
print("spherical radius of [" + str(x) + ", " + str(y) + ", " + str(z) + "] is " + str(r))
