from fractions import Fraction
def fr(x):
    x = Fraction(x)
    return str(x.numerator) if x.denominator == 1 else f"{x.numerator}/{x.denominator}"
el = Fraction(1, 100) * Fraction(2, 5) * Fraction(1000000)
print("EL = " + fr(el))

