from fractions import Fraction
def fr(x):
    x = Fraction(x)
    return str(x.numerator) if x.denominator == 1 else f"{x.numerator}/{x.denominator}"
scores = [70, 80, 90]
print("average = " + fr(Fraction(sum(scores), len(scores))))

