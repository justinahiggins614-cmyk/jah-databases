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
x=Fraction('10'); v=Fraction('2'); t=Fraction('3')
x2=x-v*t
print("Galilean transform of (" + fr(x) + ", " + fr(t) + ") with velocity " + fr(v) + " is (" + fr(x2) + ", " + fr(t) + ")")
