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
u=(Fraction('1'), Fraction('0'), Fraction('0'), Fraction('0')); v=(Fraction('2'), Fraction('1'), Fraction('0'), Fraction('0'))
m=u[0]*v[0]-u[1]*v[1]-u[2]*v[2]-u[3]*v[3]
print("Minkowski product of " + pt(u) + " and " + pt(v) + " is " + fr(m))
