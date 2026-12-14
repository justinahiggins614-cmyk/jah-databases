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
state=0; a=0
for u in us:
    if u>=0.7: state=1-state
    if state==0: a+=1
b=20-a
print(f'after 20 steps: {a} steps in state A, {b} steps in state B; fraction in A = {_fmt6(a/20.0)}')
