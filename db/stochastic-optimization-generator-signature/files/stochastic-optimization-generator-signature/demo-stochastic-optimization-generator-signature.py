from fractions import Fraction
a=Fraction(3); x=Fraction(0); h=Fraction(1,4)
es=[Fraction(1,10),Fraction(-1,20),Fraction(1,50)]
for e in es: x=x-h*(2*(x-a)+e)
print(f'x approx {float(x):.6f}')
