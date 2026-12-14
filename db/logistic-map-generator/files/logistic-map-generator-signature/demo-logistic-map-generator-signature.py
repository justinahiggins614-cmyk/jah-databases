from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
r=Fraction(4,1); x=Fraction(1,3)
for _ in range(3): x=r*x*(1-x)
print(f"with r = {fr(r)} and x0 = {fr(Fraction(1,3))}, x_3 = {fr(x)}")
