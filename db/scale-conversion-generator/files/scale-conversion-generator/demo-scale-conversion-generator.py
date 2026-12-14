from fractions import Fraction
def fr(x):
    x = Fraction(x)
    return str(x.numerator) if x.denominator == 1 else f"{x.numerator}/{x.denominator}"
m = Fraction(4, 1)
N = 25000
real_m = m * N / 100
print("real distance = " + fr(real_m) + " m")

