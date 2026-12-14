from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
def vs(v):
    return "[" + ", ".join(fr(a) for a in v) + "]"
def pt(p):
    return "(" + ", ".join(fr(a) for a in p) + ")"
def bl(b):
    return "true" if b else "false"
def bt(tr):
    return "[" + ", ".join(bl(a) for a in tr) + "]"
def vp(p):
    return "(" + ", ".join(fr(a) for a in p) + ")"
p=[Fraction('0'), Fraction('0'), Fraction('0')]; q=[Fraction('3'), Fraction('4'), Fraction('0')]
import math; d2=sum((a-b)**2 for a,b in zip(p,q)); d=Fraction(math.isqrt(d2.numerator), math.isqrt(d2.denominator))
print("distance between " + vs(p) + " and " + vs(q) + " is " + fr(d))
