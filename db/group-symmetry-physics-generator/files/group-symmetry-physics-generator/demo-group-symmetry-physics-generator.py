import math
n=12; k=8
o=n//math.gcd(n,k)
print('element a^%d in the cyclic group C_%d has order %d' % (k, n, o))
