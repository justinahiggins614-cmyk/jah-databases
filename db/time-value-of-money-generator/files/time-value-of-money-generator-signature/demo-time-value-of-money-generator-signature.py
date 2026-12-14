from fractions import Fraction
def fr(x):
    x = Fraction(x)
    return str(x.numerator) if x.denominator == 1 else f"{x.numerator}/{x.denominator}"
fv = Fraction(1000)
r = Fraction(1, 20)
n = 2
pv = fv / (1 + r) ** n
print("PV = " + fr(pv))

