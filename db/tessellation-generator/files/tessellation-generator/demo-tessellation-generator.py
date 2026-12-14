from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
n=3; k=6
ang=Fraction(n-2,n)*180; tot=k*ang
print(f"regular {n}-gons with {k} meeting at a vertex: angle {fr(ang)}, total {fr(tot)}, {'tiles' if tot==360 else 'does not tile'} the plane")
