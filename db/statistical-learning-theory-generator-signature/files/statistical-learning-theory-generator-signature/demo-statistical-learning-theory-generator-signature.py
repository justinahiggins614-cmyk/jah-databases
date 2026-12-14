from fractions import Fraction
import math
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
losses=[0, 1, 0, 0, 1]
risk=Fraction(sum(losses),len(losses))
print(f"empirical risk of losses [{', '.join(str(v) for v in losses)}] is {risk.numerator if risk.denominator==1 else f'{risk.numerator}/{risk.denominator}'}")
