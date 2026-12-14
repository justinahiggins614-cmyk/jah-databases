from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
C=Fraction(20,10*(10-1))
print(f"A food web with { 10 } species and { 20 } links has connectance {fr(C)}")
