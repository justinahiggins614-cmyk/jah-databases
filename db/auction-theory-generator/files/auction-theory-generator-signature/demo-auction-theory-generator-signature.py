from fractions import Fraction
def fr(x):
    x = Fraction(x)
    return str(x.numerator) if x.denominator == 1 else f"{x.numerator}/{x.denominator}"
n = 2
rev = Fraction(n - 1, n + 1)
print("first-price expected revenue = " + fr(rev))

