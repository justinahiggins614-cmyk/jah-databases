from fractions import Fraction
import math
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
def vs(v):
    return "[" + ", ".join(fr(a) for a in v) + "]"
def vsl(v):
    return "[" + ", ".join(vs(a) for a in v) + "]"
w=Fraction('4'); h=Fraction('3')
print("new polygon rectangle " + fr(w) + " by " + fr(h) + " has perimeter " + fr(2*(w+h)) + " and area " + fr(w*h))
