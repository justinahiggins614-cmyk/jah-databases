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
u=[Fraction('1'), Fraction('2'), Fraction('3'), Fraction('4')]; v=[Fraction('5'), Fraction('6'), Fraction('7'), Fraction('8')]
print("squared distance between " + vs(u) + " and " + vs(v) + " is " + fr(sum((a-b)**2 for a,b in zip(u,v))))
