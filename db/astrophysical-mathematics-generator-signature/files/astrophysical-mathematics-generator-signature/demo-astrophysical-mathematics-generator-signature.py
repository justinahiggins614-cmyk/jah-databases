from fractions import Fraction
import math
a=Fraction(4,1)
p=math.isqrt(a.numerator); q=math.isqrt(a.denominator)
print(f'period ratio = {Fraction(p**3,q**3)}')
