from fractions import Fraction
def fr(x):
    x = Fraction(x)
    return str(x.numerator) if x.denominator == 1 else f"{x.numerator}/{x.denominator}"
bids = [100, 80, 60]
s = sorted(bids, reverse=True)
print("payment = " + str(s[1]))

