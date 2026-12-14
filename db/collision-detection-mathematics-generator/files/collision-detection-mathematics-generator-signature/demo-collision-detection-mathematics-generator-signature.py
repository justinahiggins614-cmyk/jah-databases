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
C1=(0, 0); r1=3; C2=(4, 0); r2=2
d2=sum((Fraction(C1[i])-Fraction(C2[i]))**2 for i in range(2)); d=sqrtrat(d2); s=r1+r2
rel='overlap: centre distance '+fr(d)+' is less than '+fr(s) if d<s else ('touch: centre distance '+fr(d)+' equals '+fr(s) if d==s else 'are separate: centre distance '+fr(d)+' exceeds '+fr(s))
print(f"circles centred at {fmt(C1)} with radius {r1} and {fmt(C2)} with radius {r2} {rel}")
