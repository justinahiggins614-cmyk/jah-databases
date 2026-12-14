from fractions import Fraction as F
mat=[[3, 0], [5, 1]]; x=F(1,2)
a,b,c,d=F(mat[0][0]),F(mat[0][1]),F(mat[1][0]),F(mat[1][1])
fA=a*x+b*(1-x); fB=c*x+d*(1-x); fbar=x*fA+(1-x)*fB; v=x*fA/fbar
def s(z): return str(z.numerator) if z.denominator==1 else str(z.numerator)+'/'+str(z.denominator)
print('replicator step: x = ' + s(v) + ' after one step from x = ' + s(x) + ' with payoffs ' + str(mat))
