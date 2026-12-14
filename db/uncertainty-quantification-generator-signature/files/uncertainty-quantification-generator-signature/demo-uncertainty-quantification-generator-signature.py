from fractions import Fraction
import math
data=[2, 2, 6, 6]
n=len(data); mean=Fraction(sum(data),n)
var=sum((Fraction(v)-mean)**2 for v in data)/n
s=Fraction(math.isqrt(var.numerator),math.isqrt(var.denominator))
se=s/math.isqrt(n)
print(f'mean = {float(mean):.6f}, standard error = {float(se):.6f}')
