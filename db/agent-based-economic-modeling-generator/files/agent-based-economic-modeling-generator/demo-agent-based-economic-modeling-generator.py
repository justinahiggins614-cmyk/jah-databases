from fractions import Fraction as F
wealth=[0, 10]
n=len(wealth)
mu=F(sum(wealth),n)
num=sum(abs(x-y) for x in wealth for y in wealth)
v=F(num)/(2*n*n*mu)
s=str(v.numerator) if v.denominator==1 else str(v.numerator)+'/'+str(v.denominator)
print('Gini coefficient = ' + s + ' for the wealth ' + str(wealth))
