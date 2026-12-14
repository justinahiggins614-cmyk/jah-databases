from fractions import Fraction
N=100; e=Fraction(1,10)
n=Fraction(N)/(1+N*e*e)
print(f'sample size = {n}')
