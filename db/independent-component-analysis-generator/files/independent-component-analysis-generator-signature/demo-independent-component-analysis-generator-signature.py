import math
a,b=4,9
s1=__import__('fractions').Fraction(1,math.isqrt(a)); s2=__import__('fractions').Fraction(1,math.isqrt(b))
print(f'whitening scales = {s1}, {s2}')
