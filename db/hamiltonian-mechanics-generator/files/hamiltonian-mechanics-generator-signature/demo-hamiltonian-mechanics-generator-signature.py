from fractions import Fraction
m=2; k=8
a=Fraction(1,2*m); b=Fraction(k,2)
def term(c,var):
    if c==1: return var
    if c==-1: return '-'+var
    return (str(c.numerator) if c.denominator==1 else f'{c.numerator}/{c.denominator}')+var
xd='p' if m==1 else f'p/{m}'
print(f'Harmonic oscillator with m = {m}, k = {k}: H = {term(a, chr(112)+chr(178))} + {term(b, chr(120)+chr(178))}, ẋ = {xd}, ṗ = -{k}x')
