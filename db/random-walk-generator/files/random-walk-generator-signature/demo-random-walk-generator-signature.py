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
us=_uni(seed,20)
pos=0; up=0
for u in us:
    if u<0.5: pos+=1; up+=1
    else: pos-=1
down=20-up
print(f'final position = {pos} after 20 steps; {up} up steps, {down} down steps')
