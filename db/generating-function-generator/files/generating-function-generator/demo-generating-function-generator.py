import math
n,k=5,3
c=math.comb(n+k-1,k-1)
print(f'coefficient of x^{n} in 1/(1-x)^{k} = {c}')
