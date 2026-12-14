from fractions import Fraction
a=Fraction(7,2); c=3; lo,hi=0,7
best=None
for x in range(lo,hi+1):
    v=(x-a)**2+c
    if best is None or v<best[1]: best=(x,v)
print(f'best grid point x = {best[0]}, value = {best[1]}, error bound = 1/4')
