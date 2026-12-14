from fractions import Fraction
a,b,c,d=100,2,20,3
Ps=Fraction(a-c,b+d); Qs=a-b*Ps
print(f'P* = {Ps}, Q* = {Qs}')
