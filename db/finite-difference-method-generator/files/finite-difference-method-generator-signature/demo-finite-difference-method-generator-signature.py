from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
def poly(c,x):
    v=Fraction(0)
    for cc in reversed(c):
        v=v*Fraction(x)+Fraction(cc)
    return v
c=[0, 0, 1]; x=Fraction('1'); h=Fraction('1/10')
print(f"forward difference of x^2 at {fr(x)} with h={fr(h)} is {fr((poly(c,x+h)-poly(c,x))/h)}")
