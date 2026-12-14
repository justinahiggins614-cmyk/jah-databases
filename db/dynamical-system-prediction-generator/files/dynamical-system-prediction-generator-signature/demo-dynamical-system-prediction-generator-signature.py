from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
a=Fraction(2,1); b=Fraction(1,1); x=Fraction(0,1)
for _ in range(3): x=a*x+b
print(f"with x_{{n+1}} = {fr(a)} x_n + {fr(b)} and x_0 = {fr(Fraction(0,1))}, the prediction after 3 steps is x_3 = {fr(x)}")
