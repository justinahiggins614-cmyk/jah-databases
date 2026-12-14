from fractions import Fraction
g=[1]; lam=Fraction(1, 1); x=Fraction(1, 1)
G=sum(Fraction(c, i+2) for i, c in enumerate(g))
A=G/(1-lam/2)
fx=sum(Fraction(c)*(x**i) for i, c in enumerate(g)) + lam*A
print(f'A = {A}, f(x) = {fx}')
