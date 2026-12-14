from fractions import Fraction
import math
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
eps=Fraction(1,10); lnH=5; lnD=3
m=Fraction(lnH+lnD,1)/eps
print(f"PAC sample complexity with epsilon {fr(eps)}, ln|H| = {lnH} and ln(1/delta) = {lnD} needs at least {fr(m)} samples")
