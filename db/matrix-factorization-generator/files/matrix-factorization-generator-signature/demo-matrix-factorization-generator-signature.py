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
M=[[Fraction('2'), Fraction('1')], [Fraction('4'), Fraction('3')]]
a,b=M[0]; c,d=M[1]; m=c/a
L=[[Fraction(1), Fraction(0)], [m, Fraction(1)]]; U=[[a, b], [Fraction(0), d-b*m]]
print("LU factors of " + vsl(M) + " are L=" + vsl(L) + " and U=" + vsl(U))
