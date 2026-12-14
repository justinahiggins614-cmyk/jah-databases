from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
from fractions import Fraction
print(f"zeta(0) = {fr(Fraction(-1,2))}")
