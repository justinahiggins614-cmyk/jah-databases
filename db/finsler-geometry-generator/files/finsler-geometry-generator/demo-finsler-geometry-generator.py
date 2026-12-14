from fractions import Fraction
import math
v=(3, 4); bx=Fraction(1,10); by=Fraction(0,1)
norm=math.isqrt(v[0]*v[0]+v[1]*v[1])
print(f'randers norm = {Fraction(norm)+bx*v[0]+by*v[1]}')
