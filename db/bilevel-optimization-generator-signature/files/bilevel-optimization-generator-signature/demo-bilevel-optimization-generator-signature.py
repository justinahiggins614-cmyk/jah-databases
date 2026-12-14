from fractions import Fraction as F
x,a,yh=3,1,F(2,1)
d=abs(yh-a); U=(x-yh)**2; bound=d*(2*abs(x-yh)+d)
print(f'bilevel upper value F({x}, {yh}) = {U} with error bound {bound} for lower target a = {a} (lower error at most {d})')
