from fractions import Fraction as F
n=1
v=F(1,2)**n
s=str(v.numerator) if v.denominator==1 else str(v.numerator)+'/'+str(v.denominator)
print('fraction remaining after ' + str(n) + ' half-lives = ' + s)
