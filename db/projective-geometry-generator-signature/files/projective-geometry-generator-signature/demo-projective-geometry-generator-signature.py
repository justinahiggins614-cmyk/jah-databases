from fractions import Fraction
a,b,c,d=0,1,2,3
cr=Fraction(c-a)*Fraction(d-b)/(Fraction(c-b)*Fraction(d-a))
print(f'cross ratio = {cr}')
