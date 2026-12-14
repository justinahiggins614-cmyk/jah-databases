from fractions import Fraction
import math
a,b,c=5,2,5
T=a+c; D=a*c-b*b; disc=T*T-4*D; s=math.isqrt(disc)
l1=Fraction(T+s,2); l2=Fraction(T-s,2)
print(f'eigenvalues = {l1}, {l2}')
