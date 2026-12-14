from fractions import Fraction
from decimal import Decimal, ROUND_HALF_UP
import math
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
def f6(x):
    return str(Decimal(repr(float(x))).quantize(Decimal("0.000001"), rounding=ROUND_HALF_UP))
def vsf(v):
    return "[" + ", ".join(fr(a) for a in v) + "]"
xs=[Fraction('1/2'), Fraction('3/4'), Fraction('1/4'), Fraction('1')]; fs=[float(x) for x in xs]; m=sum(fs)/len(fs); var=sum((x-m)**2 for x in fs)/len(fs); se=math.sqrt(var)/math.sqrt(len(fs))
print("ensemble mean of predictions " + vsf(xs) + " is " + f6(m) + ", standard error bound " + f6(se))
