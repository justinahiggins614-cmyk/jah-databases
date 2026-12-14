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
r=Fraction('5'); c=Fraction('3/5'); s=Fraction('4/5')
x=r*c; y=r*s
print("polar (" + fr(r) + ", " + fr(c) + ", " + fr(s) + ") to Cartesian is (" + fr(x) + ", " + fr(y) + ")")
