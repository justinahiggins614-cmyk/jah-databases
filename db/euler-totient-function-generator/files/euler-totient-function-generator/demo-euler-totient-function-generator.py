import math
n=7
print(f'phi({n}) = {sum(1 for k in range(1,n+1) if math.gcd(k,n)==1)}')
