from fractions import Fraction
a=Fraction(3,1); c=2; x=Fraction(0)
for _ in range(4): x=(x+a)/2
v=(x-a)**2+c
print(f'after 4 steps x = {x}, f(x) = {v}')
