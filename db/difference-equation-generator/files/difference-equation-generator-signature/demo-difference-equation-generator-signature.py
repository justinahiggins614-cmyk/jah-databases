from fractions import Fraction
a=Fraction(2, 1); b=Fraction(1, 1); x0=Fraction(1, 1); n=5
xn=a**n*x0 + b*(a**n - 1)/(a - 1)
print(f'x({n}) = {xn}')
