from fractions import Fraction
from decimal import Decimal, ROUND_HALF_UP
import math
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
def f6(x):
    return str(Decimal(repr(float(x))).quantize(Decimal("0.000001"), rounding=ROUND_HALF_UP))
def vsf(v):
    return "[" + ", ".join(fr(a) for a in v) + "]"
a=Fraction('2'); b=Fraction('1'); c=Fraction('0'); t0=Fraction('0'); t1=Fraction('2'); t=Fraction('1')
f0=a*t0*t0+b*t0+c; f1=a*t1*t1+b*t1+c; L=f0+(f1-f0)*(t-t0)/(t1-t0); B=abs(a)*(t-t0)*(t1-t)
print("linear time interpolation of 2t^2+1t+0 at " + fr(t) + " between " + fr(t0) + " and " + fr(t1) + " is " + f6(L) + " with error bound " + f6(B))
