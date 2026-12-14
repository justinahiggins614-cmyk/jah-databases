x1,y1,x2,y2=0,0,3,4
dx,dy=x2-x1,y2-y1
import math
d=abs(dx)+abs(dy) if 'Manhattan'=='Manhattan' else max(abs(dx),abs(dy)) if 'Manhattan'=='Chebyshev' else math.isqrt(dx*dx+dy*dy)
print(f'Manhattan distance between ({x1}, {y1}) and ({x2}, {y2}) = {d}')
