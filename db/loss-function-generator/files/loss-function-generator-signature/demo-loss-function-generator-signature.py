from fractions import Fraction
import math
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
pred=[1, 2, 3]; targ=[1, 3, 2]
mse=sum((Fraction(p)-Fraction(t))**2 for p,t in zip(pred,targ))/len(pred)
v=lambda t: '['+', '.join(str(u) for u in t)+']'
print(f"mean squared error of predictions {v(pred)} against {v(targ)} is {fr(mse)}")
