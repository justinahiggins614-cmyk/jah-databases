import math
n=0
b=[0]*(n+1); b[0]=1
for i in range(1,n+1): b[i]=sum(math.comb(i-1,k)*b[k] for k in range(i))
print(f'B({n}) = {b[n]}')
