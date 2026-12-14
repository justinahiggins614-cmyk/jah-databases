from fractions import Fraction
def fr(x):
    x = Fraction(x)
    return str(x.numerator) if x.denominator == 1 else f"{x.numerator}/{x.denominator}"
p0 = (0, 0)
p1 = (2, 4)
p2 = (4, 0)
t = Fraction(1, 2)
x = (1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * p1[0] + t * t * p2[0]
y = (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * p1[1] + t * t * p2[1]
print("point = (" + fr(x) + ", " + fr(y) + ")")

