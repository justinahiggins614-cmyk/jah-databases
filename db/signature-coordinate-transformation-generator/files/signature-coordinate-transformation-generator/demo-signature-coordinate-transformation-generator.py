import math
x=5; y=0
r=math.hypot(x, y)
th=math.atan2(y, x)
ths='0' if abs(th)<1e-9 else ('pi/2' if abs(th-math.pi/2)<1e-9 else ('pi' if abs(th-math.pi)<1e-9 else '-pi/2'))
print(f'cartesian ({x}, {y}) = polar (r = {int(r)}, theta = {ths})')
