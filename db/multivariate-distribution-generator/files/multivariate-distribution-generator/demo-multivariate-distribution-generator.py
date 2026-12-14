from fractions import Fraction
import math
n=4; xs=(2, 1, 1); ps=[Fraction(1,2), Fraction(1,3), Fraction(1,6)]
coef=math.factorial(n)
for x in xs: coef//=math.factorial(x)
prob=Fraction(coef,1)
for pi,x in zip(ps,xs): prob*=pi**x
print(f'P(X = {xs}) = {prob}')

