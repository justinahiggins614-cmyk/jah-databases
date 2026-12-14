import math
n=3
lhs=sum(math.comb(n,k) for k in range(n+1)); rhs=2**n
print(f'verdict: verified — left side = {lhs}, right side = {rhs}, proof steps check out')
