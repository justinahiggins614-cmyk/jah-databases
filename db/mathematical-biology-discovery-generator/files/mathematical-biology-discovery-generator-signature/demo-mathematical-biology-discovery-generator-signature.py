from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
a=Fraction('2'); b=Fraction('1'); c=Fraction('3'); d=Fraction('1')
print(f"Lotka-Volterra with a={fr(a)}, b={fr(b)}, c={fr(c)}, d={fr(d)} has equilibrium ({fr(c/d)}, {fr(a/b)})")
