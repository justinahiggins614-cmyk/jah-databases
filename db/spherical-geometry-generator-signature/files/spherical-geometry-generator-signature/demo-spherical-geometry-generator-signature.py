from fractions import Fraction
lon1=0; lon2=60
d=Fraction(abs(lon2-lon1),180)
s='0' if d==0 else ('pi' if d==1 else ('-pi' if d==-1 else (f'{d.numerator}*pi' if d.denominator==1 else (f'pi/{d.denominator}' if d.numerator==1 else (f'-pi/{d.denominator}' if d.numerator==-1 else f'{d.numerator}*pi/{d.denominator}')))))
print(f'great-circle distance = {s}')
