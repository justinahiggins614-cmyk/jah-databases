from fractions import Fraction
p,q,x0,y0,x1,y1=1,1,0,0,1,1
print(Fraction(p)*(x1*x1-x0*x0)/2 + Fraction(q)*(y1*y1-y0*y0)/2)
