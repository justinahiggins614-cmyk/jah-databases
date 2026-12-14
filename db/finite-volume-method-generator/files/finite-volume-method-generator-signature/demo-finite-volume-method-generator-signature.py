from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
u=Fraction('10'); up=Fraction('4'); C=Fraction('1/2')
print(f"upwind advection update of {fr(u)} with upwind {fr(up)} and C={fr(C)} gives {fr(u-C*(u-up))}")
