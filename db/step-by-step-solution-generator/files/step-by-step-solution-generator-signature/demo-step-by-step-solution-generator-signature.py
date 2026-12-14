from fractions import Fraction
def fr(x):
    x = Fraction(x)
    return str(x.numerator) if x.denominator == 1 else f"{x.numerator}/{x.denominator}"
a = Fraction(2)
b = Fraction(4)
c = Fraction(10)
x = (c - b) / a
print("x = " + fr(x))

