import math
m,n=2,3
print(f'Z_{m} x Z_{n} is isomorphic to Z_{m*n}' if math.gcd(m,n)==1 else f'Z_{m} x Z_{n} is not isomorphic to Z_{m*n}')
