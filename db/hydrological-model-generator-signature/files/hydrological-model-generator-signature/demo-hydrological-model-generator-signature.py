from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
P=Fraction('120'); Q=Fraction('45'); ET=Fraction('60')
print(f"with precipitation {fr(P)}, runoff {fr(Q)} and evaporation {fr(ET)}, storage change is {fr(P-Q-ET)}")
