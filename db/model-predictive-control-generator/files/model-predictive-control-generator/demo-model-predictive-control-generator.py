from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
x=1; r=5; lam=1
u=Fraction(r-x,1+lam)
print(f"one-step MPC from x={x} to target {r} with lambda {lam} gives control {fr(u)}")
