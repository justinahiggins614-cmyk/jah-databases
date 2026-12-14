import math
from fractions import Fraction
x=float(Fraction('1/2')); y=float(Fraction('1/2'))
b=math.gamma(x)*math.gamma(y)/math.gamma(x+y)
print(f"Beta(1/2, 1/2) to 12 decimal places is {b:.12f}")

