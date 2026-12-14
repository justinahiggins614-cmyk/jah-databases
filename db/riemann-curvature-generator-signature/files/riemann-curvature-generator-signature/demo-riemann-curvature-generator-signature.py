from fractions import Fraction as F
r=2; th='pi/6'
tab={'0':F(0),'pi/6':F(1,4),'pi/4':F(1,2),'pi/3':F(3,4),'pi/2':F(1),'2pi/3':F(3,4)}
v=tab[th]
s=str(v.numerator) if v.denominator==1 else str(v.numerator)+'/'+str(v.denominator)
print('R^theta_{phi theta phi} = ' + s + ' on the sphere of radius ' + str(r) + ' at theta = ' + th)
