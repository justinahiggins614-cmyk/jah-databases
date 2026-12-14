from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
a=2; b=1; d=2
tr=a+d; det=a*d-b*b; disc=tr*tr-4*det
import math; r=math.isqrt(disc)
l1=Fraction(tr+r,2); l2=Fraction(tr-r,2)
print(f"eigenvalues of [[{a}, {b}], [{b}, {d}]] are {fr(l1)} and {fr(l2)}")
