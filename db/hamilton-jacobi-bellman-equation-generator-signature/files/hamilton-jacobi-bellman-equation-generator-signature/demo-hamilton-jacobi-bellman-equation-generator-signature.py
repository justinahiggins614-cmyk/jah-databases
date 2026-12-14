import math
a,q=-1,3
s=math.isqrt(a*a+q)
P=a+s
print(f'LQR value function V(x) = {P}*x^2 with a = {a}, b = 1, q = {q}, r = 1')
