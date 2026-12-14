from fractions import Fraction
import math
n=5; p=Fraction(1,2)
e=Fraction(math.comb(n,2),1)*p
print(f'E[edges] = {e}')

