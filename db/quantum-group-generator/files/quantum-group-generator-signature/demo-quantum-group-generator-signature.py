from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
n=3; q=Fraction('2')
v=sum(q**k for k in range(n))
print(f"q-integer [{n}]_q with q = {fr(q)} is {fr(v)}")
