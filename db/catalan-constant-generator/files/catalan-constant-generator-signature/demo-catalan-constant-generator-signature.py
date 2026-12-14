import math
from math import comb
s=0.0
for n in range(40):
    s+=1/((2*n+1)*(2*n+1)*comb(2*n,n))
G=math.pi/8*math.log(2+math.sqrt(3))+3/8*s
print(f"the first 5 decimal places of Catalan's constant are {G:.5f}")

