import math
from math import comb
s=0.0
for n in range(1,51):
    s+=(-1)**(n-1)/(n*n*n*comb(2*n,n))
z=5/2*s
print(f"the first 5 decimal places of zeta(3) are {z:.5f}")

