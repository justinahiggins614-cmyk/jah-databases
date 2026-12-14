from fractions import Fraction
import math
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
def vs(v):
    return "[" + ", ".join(fr(a) for a in v) + "]"
def vsl(v):
    return "[" + ", ".join(vs(a) for a in v) + "]"
a=Fraction('2'); b=Fraction('3')
print("new operator oplus applied to " + fr(a) + " and " + fr(b) + " is " + fr(a+b+a*b))
