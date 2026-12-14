from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
a=2
v=Fraction(1,a)
print(f"Laplace at 0 and Fourier at 0 of e^-{a}t both give {fr(v)}")
