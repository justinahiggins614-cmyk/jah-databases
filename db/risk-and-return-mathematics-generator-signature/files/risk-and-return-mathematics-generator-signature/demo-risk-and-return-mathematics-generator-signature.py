from fractions import Fraction
def fr(x):
    x = Fraction(x)
    return str(x.numerator) if x.denominator == 1 else f"{x.numerator}/{x.denominator}"
ws = [Fraction(1, 2), Fraction(1, 4), Fraction(1, 4)]
rs = [Fraction(1, 10), Fraction(-1, 20), Fraction(3, 20)]
er = sum(a * b for a, b in zip(ws, rs))
print("E[R] = " + fr(er))

