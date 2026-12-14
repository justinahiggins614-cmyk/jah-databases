from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
a=Fraction('3/5'); b=Fraction('4/5')
print(f"measuring state (3/5, 4/5) in the computational basis gives P(0) = {fr(a*a)}")
