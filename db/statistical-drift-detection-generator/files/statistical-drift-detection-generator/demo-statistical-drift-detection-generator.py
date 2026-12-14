from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
def vs(v):
    return "[" + ", ".join(fr(a) for a in v) + "]"
def vsl(v):
    return "[" + ", ".join(vs(a) for a in v) + "]"
m1=Fraction('5'); m2=Fraction('3')
print("mean shift from " + fr(m1) + " to " + fr(m2) + " is " + fr(m1-m2))
