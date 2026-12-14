import math
from fractions import Fraction
N,m=20,6
c=sum(1 for k in range(1,N+1) if math.gcd(k,m)==1)
print(f'coprime count = {c} of {N}, probability = {Fraction(c,N)}')
