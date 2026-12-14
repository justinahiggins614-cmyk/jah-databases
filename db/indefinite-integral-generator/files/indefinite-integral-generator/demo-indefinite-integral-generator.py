def d(v):
    r = round(v, 10)
    return str(int(r)) if r == int(r) else repr(r)
import math
F = lambda x: x**3/3
f = lambda x: x**2
x0 = 2
h = 0.00001
print('antiderivative: x^3/3 + C')
print('check at x = ' + d(x0) + ': F\'(x0) = ' + d((F(x0+h)-F(x0-h))/(2*h)) + ', f(x0) = ' + d(f(x0)))
