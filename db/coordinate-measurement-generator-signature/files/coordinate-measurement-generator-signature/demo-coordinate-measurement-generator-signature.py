from fractions import Fraction
def fr(x):
    x = Fraction(x)
    return str(x.numerator) if x.denominator == 1 else f"{x.numerator}/{x.denominator}"
x1 = 0
y1 = 0
x2 = 3
y2 = 4
dx = x2 - x1
dy = y2 - y1
print("distance = " + str(int((dx * dx + dy * dy) ** 0.5)))

