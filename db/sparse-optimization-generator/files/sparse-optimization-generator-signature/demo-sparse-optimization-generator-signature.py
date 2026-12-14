from fractions import Fraction
from decimal import Decimal, ROUND_HALF_UP
import math
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
def f6(x):
    return str(Decimal(repr(float(x))).quantize(Decimal("0.000001"), rounding=ROUND_HALF_UP))
def vs(v):
    return "[" + ", ".join(fr(a) for a in v) + "]"
def vsl(v):
    return "[" + ", ".join(vs(a) for a in v) + "]"
def vsf(v):
    return "[" + ", ".join(fr(a) for a in v) + "]"
y=Fraction('5'); lam=Fraction('1/2'); k=3
def S(z, l):
    return z-l if z>l else (z+l if z<-l else Fraction(0))
x=S(y, lam); resid=abs(y-x); bound=resid/(2**k)
print("soft-thresholded value of " + fr(y) + " with lambda " + fr(lam) + " after " + str(k) + " sweeps is " + fr(x))
