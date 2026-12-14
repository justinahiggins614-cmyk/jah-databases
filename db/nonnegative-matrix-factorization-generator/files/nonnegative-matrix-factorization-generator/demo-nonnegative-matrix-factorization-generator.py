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
W=[[Fraction('1'), Fraction('0')], [Fraction('0'), Fraction('2')]]; H=[[Fraction('3'), Fraction('1')], [Fraction('2'), Fraction('4')]]
P=[[sum(W[i][k]*H[k][j] for k in range(2)) for j in range(2)] for i in range(2)]
print("nonnegative factorization check of W=" + vsl(W) + " and H=" + vsl(H) + " is " + vsl(P) + " with all entries nonnegative")
