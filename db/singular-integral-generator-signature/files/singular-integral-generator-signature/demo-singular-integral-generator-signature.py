from fractions import Fraction
a=Fraction(0,1)
print(f'Cauchy integral around the unit circle of 1/(z - ({a})) = {1 if abs(a)<1 else 0}')
