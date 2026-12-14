from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
c=Fraction(1,2); d=Fraction(1,1)
xs=d/(1-c); ac=abs(c); stab='stable' if ac<1 else 'unstable'; cmpw='less than' if ac<1 else 'greater than'
print(f"the Poincare return map P(x) = ({fr(c)}) x + {fr(d)} has the fixed point x = {fr(xs)}, which is {stab} since |{fr(c)}| is {cmpw} 1")
