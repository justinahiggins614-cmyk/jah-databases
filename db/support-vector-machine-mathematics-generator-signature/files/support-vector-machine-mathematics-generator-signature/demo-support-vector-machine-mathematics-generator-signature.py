from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
def vs(v):
    return "[" + ", ".join(fr(a) for a in v) + "]"
def vsl(v):
    return "[" + ", ".join(vs(a) for a in v) + "]"
w=[Fraction('1'), Fraction('2')]; x=[Fraction('3'), Fraction('4')]; b=Fraction('1')
print("decision value of w=" + vs(w) + " on x=" + vs(x) + " with b=" + fr(b) + " is " + fr(sum(a*c for a,c in zip(w,x))+b))
