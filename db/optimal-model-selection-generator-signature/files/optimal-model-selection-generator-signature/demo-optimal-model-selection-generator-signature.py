from fractions import Fraction
import math
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
k=3; lnl=Fraction(-123,2)
aic=2*k-2*lnl
print(f"AIC of model A with k={k} and log-likelihood {fr(lnl)} is {fr(aic)}")
