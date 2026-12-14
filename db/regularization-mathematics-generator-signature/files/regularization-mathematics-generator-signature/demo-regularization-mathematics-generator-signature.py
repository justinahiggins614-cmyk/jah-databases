from fractions import Fraction
import math
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
w=[1, 2, 3]; lam=Fraction(1,10)
pen=lam*sum(Fraction(v)**2 for v in w)
v=lambda t: '['+', '.join(str(u) for u in t)+']'
print(f"L2 penalty of weights {v(w)} with lambda {fr(lam)} is {fr(pen)}")
