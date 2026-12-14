import math
cycles=[[1, 2, 3], [4, 5]]
o=1
for c in cycles:
    o=o*len(c)//math.gcd(o,len(c))
cs=''.join('('+ ' '.join(str(x) for x in c) +')' for c in cycles)
print(f'order of {cs} is {o}')
