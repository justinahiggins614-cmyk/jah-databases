from fractions import Fraction
import math
n=10; k=8
tot=sum(math.comb(n,j) for j in range(k,n+1))
prob=Fraction(tot,2**n)
print(f'P(S_{n} >= {k}) = {prob}')

