from fractions import Fraction
a,b,c,d,z=1,0,0,1,2
print(f'Mobius map ({a}z + {b})/({c}z + {d}) at z = {z} gives {Fraction(a*z+b, c*z+d)}')
