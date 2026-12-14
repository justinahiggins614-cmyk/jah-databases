from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
def vs(v):
    return "[" + ", ".join(fr(a) for a in v) + "]"
def vsl(v):
    return "[" + ", ".join(vs(a) for a in v) + "]"
x=[Fraction('1'), Fraction('2')]; y=[Fraction('3'), Fraction('4')]
print("linear kernel of " + vs(x) + " and " + vs(y) + " is " + fr(sum(a*b for a,b in zip(x,y))))
