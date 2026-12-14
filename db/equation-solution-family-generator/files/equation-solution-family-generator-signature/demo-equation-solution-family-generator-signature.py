from fractions import Fraction
def term(c,v):
    if c==0: return ''
    if c==1: return v
    if c==-1: return '-'+v
    if c.denominator==1: return f'{c.numerator}{v}'
    if c.numerator==1: return f'{v}/{c.denominator}'
    if c.numerator==-1: return f'-{v}/{c.denominator}'
    return f'{c.numerator}{v}/{c.denominator}'
a=Fraction(2,1)
t=term(a,'x')
print('y = '+t+' + C' if t else 'y = C')
