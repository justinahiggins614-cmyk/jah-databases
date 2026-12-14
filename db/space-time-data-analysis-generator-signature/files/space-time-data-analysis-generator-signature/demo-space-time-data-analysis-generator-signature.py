from fractions import Fraction
import math
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
def vs(v):
    return "[" + ", ".join(fr(a) for a in v) + "]"
def vsl(v):
    return "[" + ", ".join(vs(a) for a in v) + "]"
pts=[[0, 0, 0, 0], [2, 0, 0, 1]]
n=len(pts)
C=[Fraction(sum(p[i] for p in pts), n) for i in range(4)]
print("space-time centroid of " + vsl(pts) + " is " + vs(C))
