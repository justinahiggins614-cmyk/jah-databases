import math
a=(0, 0, 0); b=(3, 4, 0)
d2=sum((b[i]-a[i])**2 for i in range(3))
print('C-alpha distance = ' + str(math.isqrt(d2)) + ' for atoms at ' + str(a) + ' and ' + str(b))
