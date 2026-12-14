from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
print(f"2F1(-1, 2; 3; 1/2) = {fr(Fraction(2,3))}")
