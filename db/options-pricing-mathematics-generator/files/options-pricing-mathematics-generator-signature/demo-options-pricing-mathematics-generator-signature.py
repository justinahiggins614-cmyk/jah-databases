from fractions import Fraction
u=Fraction(11,10); d=Fraction(9,10); r=Fraction(1,20); S=100; K=100
p=(1+r-d)/(u-d)
Cu=max(S*u-K,0); Cd=max(S*d-K,0)
print(f'C = {(p*Cu+(1-p)*Cd)/(1+r)}')
