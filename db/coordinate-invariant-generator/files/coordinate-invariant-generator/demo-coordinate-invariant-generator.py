from fractions import Fraction
import math
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
def vs(v):
    return "[" + ", ".join(fr(a) for a in v) + "]"
def vsl(v):
    return "[" + ", ".join(vs(a) for a in v) + "]"
p=[Fraction('0'), Fraction('0')]; q=[Fraction('3'), Fraction('4')]
d=[a-b for a,b in zip(p,q)]
print("squared distance between " + vs(p) + " and " + vs(q) + " is " + fr(sum(t*t for t in d)))
