from fractions import Fraction
def fr(x):
    x = Fraction(x)
    return str(x.numerator) if x.denominator == 1 else f"{x.numerator}/{x.denominator}"
theta = 18
R = 6371
c = Fraction(theta * R, 180)
print("arc length = " + ("π" if c == 1 else (str(c.numerator) + "π" if c.denominator == 1 else str(c.numerator) + "π/" + str(c.denominator))) + " km")

