from fractions import Fraction
def fr(x):
    x = Fraction(x)
    return str(x.numerator) if x.denominator == 1 else f"{x.numerator}/{x.denominator}"
steps = 1
ops = 1
frac = 0
unk = 0
score = max(1, min(5, 1 + (steps + ops) // 3 + frac + unk))
print("difficulty = " + str(score))

