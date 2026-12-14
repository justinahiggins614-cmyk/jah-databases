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
a=Fraction('2'); b=Fraction('3'); c=Fraction('1'); x0=Fraction('1'); x1=Fraction('2'); x=Fraction('3/2')
f0=a*x0*x0+b*x0+c; f1=a*x1*x1+b*x1+c; L=f0+(f1-f0)*(x-x0)/(x1-x0); B=abs(a)*(x-x0)*(x1-x)
print("linear interpolation of 2x^2+3x+1 at " + fr(x) + " between " + fr(x0) + " and " + fr(x1) + " is " + f6(L) + " with error bound " + f6(B))
