from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
from math import isqrt
def dot(a,b): return sum(Fraction(x)*Fraction(y) for x,y in zip(a,b))
def sub(a,b): return tuple(Fraction(x)-Fraction(y) for x,y in zip(a,b))
def cross(a,b): return (a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0])
def fmt(p): return "(" + ", ".join(fr(x) for x in p) + ")"
def sqrtrat(x):
    n=isqrt(x.numerator); d=isqrt(x.denominator)
    assert n*n==x.numerator and d*d==x.denominator, "not a perfect square"
    return Fraction(n,d)
O=(0, 0, 0); d=(1, 0, 0); C=(5, 0, 0); r=1
oc=sub(O,C); a=dot(d,d); b=2*dot(d,oc); c=dot(oc,oc)-Fraction(r)**2
disc=b*b-4*a*c; s=sqrtrat(disc); t1=(-b-s)/(2*a); t2=(-b+s)/(2*a)
print(f"ray from {fmt(O)} in direction {fmt(d)} meets the sphere centred at {fmt(C)} with radius {fr(r)} at t = {fr(t1)} and t = {fr(t2)}")
