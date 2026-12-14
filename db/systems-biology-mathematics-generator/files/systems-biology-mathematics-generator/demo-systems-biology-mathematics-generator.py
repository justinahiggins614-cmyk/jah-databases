from fractions import Fraction as F
a,b,c,d,e,f=-2,1,2,1,-2,2
det=a*e-b*d; xs=F(-c*e+b*f,det); ys=F(-a*f+c*d,det)
def s(x): return str(x.numerator) if x.denominator==1 else str(x.numerator)+'/'+str(x.denominator)
print('steady state = (' + s(xs) + ', ' + s(ys) + ') for dx/dt = -2x + y + 2 and dy/dt = x - 2y + 2')
