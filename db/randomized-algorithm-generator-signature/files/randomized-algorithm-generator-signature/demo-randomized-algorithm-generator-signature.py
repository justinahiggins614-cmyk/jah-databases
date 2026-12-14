from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
def H(n):
    return sum((Fraction(1,i) for i in range(1,n+1)), Fraction(0))
print(f"with success probability {fr(Fraction(1,2))}, the expected number of trials is {fr(Fraction(2,1))}")
