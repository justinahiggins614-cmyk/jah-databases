from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
L=Fraction('120'); A=Fraction('40')
print(f"total stream length {fr(L)} over area {fr(A)} gives drainage density {fr(L/A)}")
