import math
n=2
r=math.isqrt(n)
print(f'{r}^2 = {r*r} < {n} < {(r+1)*(r+1)} = ({r+1})^2, so {n} is not a perfect square; sqrt({n}) is irrational by contradiction')
