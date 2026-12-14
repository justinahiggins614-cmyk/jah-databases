from fractions import Fraction
def fr(x):
    x = Fraction(x)
    return str(x.numerator) if x.denominator == 1 else f"{x.numerator}/{x.denominator}"
a = 7
b = 8
c = 9
print("answer = " + str(a * b + c))

