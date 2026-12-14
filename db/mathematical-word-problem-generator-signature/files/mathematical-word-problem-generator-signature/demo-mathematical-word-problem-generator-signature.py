from fractions import Fraction
def fr(x):
    x = Fraction(x)
    return str(x.numerator) if x.denominator == 1 else f"{x.numerator}/{x.denominator}"
n = 3
m = 4
print("Mia has " + str(n) + " bags with " + str(m) + " marbles each. Total marbles = " + str(n * m))

