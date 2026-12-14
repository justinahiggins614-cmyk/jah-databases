def d(v):
    r = round(v, 10)
    return str(int(r)) if r == int(r) else repr(r)
import math
x=1.5707963267948966
print('derivative = ' + d((x*math.cos(x) - math.sin(x))/(x*x)))
