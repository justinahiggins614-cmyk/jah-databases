import math
m=2; l=1; g=10
coef=g/l
T=2*math.pi*math.sqrt(l/g)
from fractions import Fraction
def f(x):
    x=Fraction(x).limit_denominator(1000)
    return str(x.numerator) if x.denominator==1 else f'{x.numerator}/{x.denominator}'
print(f'Pendulum with m = {m}, l = {l}, g = {g}: equation of motion θ̈ + {f(coef)} sin θ = 0, small-angle period 2π√({l}/{g}) = {T:.5f}')
