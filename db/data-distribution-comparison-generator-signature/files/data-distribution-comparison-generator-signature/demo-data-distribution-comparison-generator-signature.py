from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
def vs(v):
    return "[" + ", ".join(fr(a) for a in v) + "]"
def vsl(v):
    return "[" + ", ".join(vs(a) for a in v) + "]"
p=[Fraction('1/2'), Fraction('1/2')]; q=[Fraction('1/4'), Fraction('3/4')]
print("total variation distance between " + vs(p) + " and " + vs(q) + " is " + fr(sum(abs(a-b) for a,b in zip(p,q))/2))
