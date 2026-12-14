from fractions import Fraction
def fr(x):
    x = Fraction(x)
    return str(x.numerator) if x.denominator == 1 else f"{x.numerator}/{x.denominator}"
a = 2
b = 4
c = 10
k = 3
print("variation = " + str(a * k) + "x + " + str(b * k) + " = " + str(c * k))

