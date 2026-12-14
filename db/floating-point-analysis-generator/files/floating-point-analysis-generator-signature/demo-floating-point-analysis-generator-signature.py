import math
v=0.1
u=math.ulp(v)
nxt=math.nextafter(v, math.inf)
print(f"value = {v:.10f}")
print(f"one ulp = {u:.3e}")
print(f"next double = {nxt:.17g}")
print(f"error bound = {u:.3e}")
