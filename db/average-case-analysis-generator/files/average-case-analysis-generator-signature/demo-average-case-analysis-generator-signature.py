from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
def H(n):
    return sum((Fraction(1,i) for i in range(1,n+1)), Fraction(0))
print(f"linear search over 7 items averages {fr(Fraction(7+1,2))} comparisons")
