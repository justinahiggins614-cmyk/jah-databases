from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
R0=Fraction('0.3')/Fraction('0.1')
print(f"Transmission rate { '0.3' } and recovery rate { '0.1' } give a basic reproduction number of {fr(R0)}")
