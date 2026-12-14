def d(v):
    r = round(v, 10)
    return str(int(r)) if r == int(r) else repr(r)
import math
x=0
print('derivative = ' + d(math.sin(x) + x*math.cos(x)))
