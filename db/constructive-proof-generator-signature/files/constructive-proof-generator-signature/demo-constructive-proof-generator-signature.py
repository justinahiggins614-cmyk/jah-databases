from fractions import Fraction
a,b=1,2
m=Fraction(a+b,2)
print(f'midpoint = {m}, {a} < {m} < {b}: {a < m < b}')
