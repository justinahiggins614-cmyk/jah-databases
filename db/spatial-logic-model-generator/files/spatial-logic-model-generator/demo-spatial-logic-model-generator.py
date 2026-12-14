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
p=(Fraction('1'), Fraction('1')); c=(Fraction('0'), Fraction('0')); r=Fraction('2')
d2=(p[0]-c[0])**2+(p[1]-c[1])**2; val=d2<=r*r
print("point " + pt(p) + " within distance " + fr(r) + " of " + pt(c) + " is " + bl(val))
