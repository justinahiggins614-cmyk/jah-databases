from fractions import Fraction
a=Fraction(3,1); c=2; x=Fraction(0)
last=Fraction(0)
for _ in range(4):
    nx=(x+a)/2; last=nx-x; x=nx
v=(x-a)**2+c; b=last**2
print(f'after 4 steps x = {x}, value = {v}, error bound = {b}')
