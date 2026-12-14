from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
e=Fraction('10')/(Fraction('20')+Fraction('10'))
print(f"At concentration { '10' } with half-maximal concentration { '20' }, the effect fraction is {fr(e)}")
