from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
p=(2, 3, 4); f=Fraction('2')
print(f"point {p} with focal length {fr(f)} projects to ({fr(f*p[0]/p[2])}, {fr(f*p[1]/p[2])})")
