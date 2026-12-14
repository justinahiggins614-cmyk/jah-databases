from fractions import Fraction
a=Fraction(1,2); b=Fraction(1,2); c=Fraction(1,2)
E=a+b+c-1
s='0' if E==0 else ('pi' if E==1 else ('-pi' if E==-1 else (f'{E.numerator}*pi' if E.denominator==1 else (f'pi/{E.denominator}' if E.numerator==1 else (f'-pi/{E.denominator}' if E.numerator==-1 else f'{E.numerator}*pi/{E.denominator}')))))
print(f'excess = {s}')
