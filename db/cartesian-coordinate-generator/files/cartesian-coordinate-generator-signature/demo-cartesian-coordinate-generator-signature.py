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
p=(Fraction('0'), Fraction('0')); q=(Fraction('3'), Fraction('4'))
import math; d2=(q[0]-p[0])**2+(q[1]-p[1])**2; d=Fraction(math.isqrt(d2.numerator), math.isqrt(d2.denominator))
print("distance between " + pt(p) + " and " + pt(q) + " is " + fr(d))
