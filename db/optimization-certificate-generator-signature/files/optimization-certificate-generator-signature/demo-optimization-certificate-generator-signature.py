from fractions import Fraction as F
c,d,R,x,y=2,3,4,3,1
P=c*x+d*y; D=R*min(c,d); gap=F(P-D)
print('duality gap = ' + str(gap) + ' certifies the optimum lies in [' + str(D) + ', ' + str(P) + '] for min ' + str(c) + 'x + ' + str(d) + 'y subject to x + y >= ' + str(R))
