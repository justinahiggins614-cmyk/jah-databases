def d(v):
    r = round(v, 10)
    return str(int(r)) if r == int(r) else repr(r)
import math
x=1
print('derivative = ' + d(2*x*math.cos(x*x)))
