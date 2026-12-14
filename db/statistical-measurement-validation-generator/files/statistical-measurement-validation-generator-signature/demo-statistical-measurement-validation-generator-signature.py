from fractions import Fraction
def fr(x):
    x = Fraction(x)
    return str(x.numerator) if x.denominator == 1 else f"{x.numerator}/{x.denominator}"
xs = [10, 12, 14]
mean = Fraction(sum(xs), len(xs))
print("mean = " + fr(mean))

