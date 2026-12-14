import math
from fractions import Fraction
a,b,C=60,60,90
ca=math.cos(math.radians(a)); cb=math.cos(math.radians(b))
sa=math.sin(math.radians(a)); sb=math.sin(math.radians(b)); cC=math.cos(math.radians(C))
cc=Fraction(ca*cb+sa*sb*cC).limit_denominator(1000)
print(f"cos c = {cc}")
