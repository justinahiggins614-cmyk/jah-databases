def dyn_array(n):
    total=0; size=0; cap=1
    for _ in range(n):
        cost=1
        if size==cap:
            cost+=size; cap*=2
        total+=cost; size+=1
    return total
def dyn_worst(n):
    size=0; cap=1; worst=1
    for _ in range(n):
        cost=1
        if size==cap:
            cost+=size; cap*=2
        worst=max(worst,cost); size+=1
    return worst
from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
def H(n):
    return sum((Fraction(1,i) for i in range(1,n+1)), Fraction(0))
total=dyn_array(1)
print(f"1 push costs {total} operation, amortized {fr(Fraction(total,1))} per push")
