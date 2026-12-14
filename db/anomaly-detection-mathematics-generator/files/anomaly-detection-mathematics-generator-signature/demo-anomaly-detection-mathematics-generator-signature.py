from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
def vs(v):
    return "[" + ", ".join(fr(a) for a in v) + "]"
def vsl(v):
    return "[" + ", ".join(vs(a) for a in v) + "]"
x=Fraction('5'); m=Fraction('3'); var=Fraction('4')
print("squared z-score of " + fr(x) + " with mean " + fr(m) + " and variance " + fr(var) + " is " + fr((x-m)**2/var))
