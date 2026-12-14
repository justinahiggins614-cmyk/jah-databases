import math
v=3.14159265; d=6
r=float(f'{v:.6g}')
bound=0.5*10**(math.floor(math.log10(abs(v)))-d+1) if v!=0 else 0.5*10**(-d+1)
err=abs(r-v)
print(f"rounded value = {r:.10f}")
print(f"error bound = {bound:.3e}")
print(f"actual error = {err:.3e}")
