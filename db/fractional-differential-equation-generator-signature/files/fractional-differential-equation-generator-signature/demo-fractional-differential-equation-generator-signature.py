from fractions import Fraction
from math import factorial
n=0
fac=Fraction(factorial(n)*factorial(n)*(4**n), factorial(2*n))
print(f'D^(1/2) x^{n} = {fac}/sqrt(pi) * x^({Fraction(2*n-1, 2)})')
