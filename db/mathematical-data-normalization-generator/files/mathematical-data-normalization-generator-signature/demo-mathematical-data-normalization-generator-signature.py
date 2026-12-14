from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
def vs(v):
    return "[" + ", ".join(fr(a) for a in v) + "]"
def vsl(v):
    return "[" + ", ".join(vs(a) for a in v) + "]"
x=Fraction('2'); lo=Fraction('0'); hi=Fraction('5')
print("min-max normalized value of " + fr(x) + " in [" + fr(lo) + ", " + fr(hi) + "] is " + fr((x-lo)/(hi-lo)))
