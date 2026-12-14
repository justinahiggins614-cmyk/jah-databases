from fractions import Fraction
from math import comb
print(f'P(3 heads in 5 flips) = {Fraction(comb(5,3), 2**5)}')
