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
rho=Fraction('5'); c=Fraction('3/5'); s=Fraction('4/5'); z=Fraction('2')
x=rho*c; y=rho*s
print("cylindrical (" + fr(rho) + ", " + fr(c) + ", " + fr(s) + ", " + fr(z) + ") to Cartesian is (" + fr(x) + ", " + fr(y) + ", " + fr(z) + ")")
