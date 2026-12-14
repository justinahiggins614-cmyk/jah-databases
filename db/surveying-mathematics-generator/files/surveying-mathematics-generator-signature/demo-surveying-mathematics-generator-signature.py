from fractions import Fraction
def fr(x):
    x = Fraction(x)
    return str(x.numerator) if x.denominator == 1 else f"{x.numerator}/{x.denominator}"
legs = [(5, 2, 3, 1), (-3, 2, -1, 1), (-1, 1, -2, 1)]
sn = sum((Fraction(a, b) for a, b, c, d in legs), Fraction(0))
se = sum((Fraction(c, d) for a, b, c, d in legs), Fraction(0))
print("latitude misclosure = " + fr(sn) + ", departure misclosure = " + fr(se))

