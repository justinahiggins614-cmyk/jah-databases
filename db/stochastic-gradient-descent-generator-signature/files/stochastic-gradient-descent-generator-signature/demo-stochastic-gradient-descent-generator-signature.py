from fractions import Fraction
a,x0,lr=2,0,Fraction(1,4)
x1=x0-lr*2*(x0-a)
print(f'x after 1 step = {x1}')
