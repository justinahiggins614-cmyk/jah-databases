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
dt=Fraction('3'); dx=Fraction('1'); dy=Fraction('2'); dz=Fraction('2')
s2=dt*dt-dx*dx-dy*dy-dz*dz
print("spacetime interval squared of (" + fr(dt) + ", " + fr(dx) + ", " + fr(dy) + ", " + fr(dz) + ") is " + fr(s2))
