edges=[(0, 1), (1, 2), (2, 3), (3, 4)]
n=5
v=2
deg=sum(1 for u,w in edges if u==v or w==v)
from fractions import Fraction
c=Fraction(deg,n-1)
print("degree centrality of " + chr(65+v) + " = " + (str(c.numerator) if c.denominator==1 else str(c.numerator)+"/"+str(c.denominator)))

