from fractions import Fraction
def fr(x):
    x = Fraction(x)
    return str(x.numerator) if x.denominator == 1 else f"{x.numerator}/{x.denominator}"
print("Exercise: 7 + 8 = ? Answer: " + str(7 + 8) + ".")

