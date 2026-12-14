from fractions import Fraction
def fr(x):
    x = Fraction(x)
    return str(x.numerator) if x.denominator == 1 else f"{x.numerator}/{x.denominator}"
m = 15
lvl = 1 if m < 40 else (2 if m < 60 else (3 if m < 80 else 4))
print("next level = " + str(lvl))

