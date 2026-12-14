from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
Ms=Fraction('130'); Vt=Fraction('100')
print(f"dry mass {fr(Ms)} over total volume {fr(Vt)} gives bulk density {fr(Ms/Vt)}")
