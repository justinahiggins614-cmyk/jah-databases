import math
n=7
print(f'Z_{n} has {sum(1 for k in range(1,n+1) if math.gcd(k,n)==1)} generators')
