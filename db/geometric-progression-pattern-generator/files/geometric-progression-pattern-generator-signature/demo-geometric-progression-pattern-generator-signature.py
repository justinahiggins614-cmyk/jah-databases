from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
a=Fraction('2'); r=Fraction('2'); n=5
print(f"term {n} of the geometric progression starting {fr(a)} with ratio {fr(r)} is {fr(a*r**(n-1))}")
