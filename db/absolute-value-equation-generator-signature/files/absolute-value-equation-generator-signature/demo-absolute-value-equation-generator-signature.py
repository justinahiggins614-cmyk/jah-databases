from fractions import Fraction
a,b,c=1,0,5
s=sorted([Fraction(c-b,a),Fraction(-c-b,a)])
print('x = '+', x = '.join(str(v) for v in s))
