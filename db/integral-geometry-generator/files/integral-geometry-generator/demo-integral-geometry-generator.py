from fractions import Fraction
l=Fraction(1,1); d=Fraction(2,1)
c=2*l/d
s=f'{c.numerator}/pi' if c.denominator==1 else f'{c.numerator}/({c.denominator}*pi)'
print(f'probability = {s}')
