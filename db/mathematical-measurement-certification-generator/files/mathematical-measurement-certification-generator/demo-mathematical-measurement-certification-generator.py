from fractions import Fraction
def fr(x):
    x = Fraction(x)
    return str(x.numerator) if x.denominator == 1 else f"{x.numerator}/{x.denominator}"
m = Fraction(801, 8)
s = Fraction(100, 1)
t = Fraction(1, 4)
err = abs(m - s)
verdict = "pass" if err <= t else "fail"
print("error = " + fr(err) + "; certificate: " + verdict)

