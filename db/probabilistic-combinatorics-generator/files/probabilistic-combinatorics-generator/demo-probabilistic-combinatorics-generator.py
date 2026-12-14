from fractions import Fraction
import math
n,a,b=5,1,2
p=Fraction(a,b); v=Fraction(math.comb(n,2)*a,b)
print(f'expected number of edges in G({n}, {p}) = {v}')
