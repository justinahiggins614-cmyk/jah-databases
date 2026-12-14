def _lcg_next(state):
    return ((1103515245*state + 12345) & 0x7fffffff)
def _uni(seed, n):
    st = seed; out = []
    for _ in range(n):
        st = _lcg_next(st); out.append(st/2147483648.0)
    return out
def _fmt6(x):
    import math
    s = '-' if x < 0 else ''
    a = abs(x)
    r = math.floor(a*1e6+0.5)/1e6
    return s + f'{r:.6f}'
seed=11
us=_uni(seed,120)
import math
dt=0.1; sq=math.sqrt(dt); w=0.0
for s in range(10):
    z=sum(us[s*12:(s+1)*12])-6.0
    w+=sq*z
print(f'W(1) = {_fmt6(w)}')
