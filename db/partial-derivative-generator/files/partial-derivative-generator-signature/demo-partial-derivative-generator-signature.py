def d(v):
    r = round(v, 10)
    return str(int(r)) if r == int(r) else repr(r)
import math
x,y=2,1
fx = 2*x*y + 3*y*y
fy = x*x + 6*x*y
print('f_x = ' + d(fx) + ', f_y = ' + d(fy))
