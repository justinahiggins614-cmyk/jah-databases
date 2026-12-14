from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
Cn=Fraction('100')/(2**3)
print(f"Concentration { '100' } falls to {fr(Cn)} after { 3 } half-lives")
