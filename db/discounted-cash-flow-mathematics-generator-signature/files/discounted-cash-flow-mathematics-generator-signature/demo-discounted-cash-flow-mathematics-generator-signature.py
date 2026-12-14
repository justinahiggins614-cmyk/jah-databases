from fractions import Fraction
def fr(x):
    x = Fraction(x)
    return str(x.numerator) if x.denominator == 1 else f"{x.numerator}/{x.denominator}"
cfs = [Fraction(100, 1), Fraction(200, 1), Fraction(300, 1)]
r = Fraction(1, 10)
i0 = Fraction(500)
npv = -i0 + sum(cf / (1 + r) ** (t + 1) for t, cf in enumerate(cfs))
print("NPV = " + fr(npv))

