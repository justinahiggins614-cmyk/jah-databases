from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
L=10; P=Fraction('100'); a=4
print(f"beam of {L} with load {fr(P)} at {a} has reactions {fr(P*(L-a)/L)} and {fr(P*a/L)}")
