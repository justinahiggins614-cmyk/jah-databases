from fractions import Fraction
a,b,c,d=2,1,1,1
f0=Fraction(b,d); f1=Fraction(a+b,c+d)
v,e=(f1,1) if f1>=f0 else (f0,0)
print(f'maximum of ({a} x + {b})/({c} x + {d}) over x in [0, 1] is {v} at x = {e}')
