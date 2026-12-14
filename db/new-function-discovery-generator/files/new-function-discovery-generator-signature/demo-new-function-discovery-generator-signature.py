from fractions import Fraction
import math
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
def vs(v):
    return "[" + ", ".join(fr(a) for a in v) + "]"
def vsl(v):
    return "[" + ", ".join(vs(a) for a in v) + "]"
a=Fraction('2'); b=Fraction('3'); c=Fraction('1'); x=Fraction('2')
print("new function " + fr(a) + "x^2+" + fr(b) + "x+" + fr(c) + " at " + fr(x) + " is " + fr(a*x*x+b*x+c))
