from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
def vs(v):
    return "[" + ", ".join(fr(a) for a in v) + "]"
def vsl(v):
    return "[" + ", ".join(vs(a) for a in v) + "]"
def ef(es):
    return "[" + ", ".join("[" + str(r) + ", " + str(c) + ", " + fr(v) + "]" for r, c, v in es) + "]"
u=[Fraction('1'), Fraction('2')]; v=[Fraction('3'), Fraction('4')]
M=[[a*b for b in v] for a in u]
print("outer product of " + vs(u) + " and " + vs(v) + " is " + vsl(M))
