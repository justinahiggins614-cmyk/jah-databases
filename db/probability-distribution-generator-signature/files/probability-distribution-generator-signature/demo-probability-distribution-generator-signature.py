from fractions import Fraction
from math import comb
p=Fraction(1,2); n=5; k=2
print(f'P(X = {k}) = {Fraction(comb(n,k)) * p**k * (1-p)**(n-k)}')
