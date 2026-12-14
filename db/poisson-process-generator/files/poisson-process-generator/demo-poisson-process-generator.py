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
lam=2; seed=11
us=_uni(seed,100)
p=lam*0.1
count=sum(1 for u in us if u<p)
print(f'{count} events in 10 time units; theoretical mean = {_fmt6(lam*10.0)}')
