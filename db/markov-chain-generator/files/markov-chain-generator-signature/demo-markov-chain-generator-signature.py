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
state=0; c0=0
for u in us:
    state=(0 if u<0.7 else 1) if state==0 else (0 if u<0.4 else 1)
    if state==0: c0+=1
c1=20-c0
print(f'after 20 steps: {c0} visits to state 0, {c1} visits to state 1; fraction in state 0 = {_fmt6(c0/20.0)}')
