import math
from fractions import Fraction
n,k=5,5
p=Fraction(sum(math.comb(n,i) for i in range(k,n+1)),2**n)
print(f'p = {p}')
