from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
a=Fraction('0'); b=Fraction('1')
print(f"Laplace on [0,1] with u(0)={fr(a)} and u(1)={fr(b)} has boundary fluxes {fr(a-b)} and {fr(b-a)}")
