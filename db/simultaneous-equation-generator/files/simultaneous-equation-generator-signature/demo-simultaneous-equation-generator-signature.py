from fractions import Fraction
a,b,c,d,e,f=1,2,3,-1,8,3
det=a*d-b*c
x=Fraction(e*d-b*f,det); y=Fraction(a*f-e*c,det)
print(f'x = {x}, y = {y}')
