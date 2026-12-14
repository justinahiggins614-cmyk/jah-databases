from fractions import Fraction as F
pts=[(1, 2), (2, 3), (3, 5), (4, 4), (5, 6)]
x0=6
n=len(pts); sx=sum(p[0] for p in pts); sy=sum(p[1] for p in pts)
sxx=sum(p[0]*p[0] for p in pts); sxy=sum(p[0]*p[1] for p in pts)
slope=F(n*sxy-sx*sy, n*sxx-sx*sx); inter=F(sy-slope*sx, n)
ybar=F(sy,n); ss_tot=sum((F(p[1])-ybar)**2 for p in pts)
ss_res=sum((F(p[1])-(slope*p[0]+inter))**2 for p in pts)
r2=F(1)-ss_res/ss_tot; pred=slope*x0+inter
print(f'slope = {float(slope):.4f}, intercept = {float(inter):.4f}, R2 = {float(r2):.4f}, prediction at x = {x0} is {float(pred):.4f}')
