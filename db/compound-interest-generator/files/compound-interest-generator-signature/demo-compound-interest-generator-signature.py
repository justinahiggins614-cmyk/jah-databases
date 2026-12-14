from fractions import Fraction
def fr(x):
    x = Fraction(x)
    return str(x.numerator) if x.denominator == 1 else f"{x.numerator}/{x.denominator}"
p = Fraction(1000)
r = Fraction(1, 20)
n = 5
fv = p * (1 + r) ** n
print("FV = " + fr(fv))

