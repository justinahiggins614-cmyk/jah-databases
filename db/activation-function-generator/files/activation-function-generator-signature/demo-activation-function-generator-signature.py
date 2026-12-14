from fractions import Fraction
import math
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
x=Fraction(-3,1)
y=x if x>0 else Fraction(0)
print(f"ReLU of {fr(x)} is {fr(y)}")
