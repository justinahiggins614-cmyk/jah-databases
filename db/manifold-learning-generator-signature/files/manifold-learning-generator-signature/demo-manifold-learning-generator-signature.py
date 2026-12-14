from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
def vs(v):
    return "[" + ", ".join(fr(a) for a in v) + "]"
def vsl(v):
    return "[" + ", ".join(vs(a) for a in v) + "]"
u=[Fraction('0'), Fraction('0')]; v=[Fraction('3'), Fraction('4')]
print("squared distance between " + vs(u) + " and " + vs(v) + " is " + fr(sum((a-b)**2 for a,b in zip(u,v))))
