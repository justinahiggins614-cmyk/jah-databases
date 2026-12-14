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
tr=[True, False, True]; i=0
print("next p at position " + str(i) + " of trace " + bt(tr) + " is " + bl(tr[i+1]))
