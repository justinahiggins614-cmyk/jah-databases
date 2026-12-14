from fractions import Fraction
def fr(x):
    x = Fraction(x)
    return str(x.numerator) if x.denominator == 1 else f"{x.numerator}/{x.denominator}"
R = 10
n = 8
res = Fraction(R, 2 ** n)
print("resolution = " + fr(res) + " units")

