from fractions import Fraction
def fr(x):
    x = Fraction(x)
    return str(x.numerator) if x.denominator == 1 else f"{x.numerator}/{x.denominator}"
mid = (Fraction(100, 1) + Fraction(101, 1)) / 2
print("mid = " + fr(mid))

