from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
a=3; c=5
print(f"triangle with sides 3, 4, 5 has aspect ratio {fr(Fraction(c,a))}")
