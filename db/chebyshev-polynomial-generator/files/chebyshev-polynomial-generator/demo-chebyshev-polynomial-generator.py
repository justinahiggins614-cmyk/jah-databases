from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
print(f"T_0(1/2) = {fr(Fraction(1,1))}")
