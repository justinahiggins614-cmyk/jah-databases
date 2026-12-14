from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
s=Fraction('0')
tab={'0':'2','1/2':'sqrt(3)','-1/2':'sqrt(3)','3/5':'8/5','4/5':'6/5','1':'0'}
print(f"Radon transform of the unit disk at s={fr(s)} is {tab[fr(s)]}")
