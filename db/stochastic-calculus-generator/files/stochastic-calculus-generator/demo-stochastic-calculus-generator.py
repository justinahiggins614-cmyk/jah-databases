def make_rng(seed):
    a = seed & 0xFFFFFFFF
    def nxt():
        nonlocal a
        a = (a + 0x6D2B79F5) & 0xFFFFFFFF
        t = ((a ^ (a >> 15)) * (a | 1)) & 0xFFFFFFFF
        im = ((t ^ (t >> 7)) * (t | 61)) & 0xFFFFFFFF
        t = (((t + im) & 0xFFFFFFFF) ^ t) & 0xFFFFFFFF
        return ((t ^ (t >> 14)) & 0xFFFFFFFF) / 4294967296.0
    return nxt
import math
def box_pair(rng):
    u1 = rng(); u2 = rng()
    if u1 == 0: u1 = 1e-300
    r = math.sqrt(-2.0 * math.log(u1)); th = 2.0 * math.pi * u2
    return (r * math.cos(th), r * math.sin(th))
def normals(rng, n):
    out = []
    while len(out) < n:
        z0, z1 = box_pair(rng)
        out.append(z0)
        if len(out) < n: out.append(z1)
    return out
seed = 101; mu = 0.05; sigma = 0.2
n_coarse = 100; dt_c = 1.0 / n_coarse; dt_f = dt_c / 2.0; sq_f = math.sqrt(dt_f)
rng = make_rng(seed); sum_f = 0.0; sum_c = 0.0
for _p in range(1000):
    zs = normals(rng, 2 * n_coarse)
    x = 1.0
    for j in range(2 * n_coarse):
        x *= (1.0 + mu * dt_f + sigma * sq_f * zs[j])
    xc = 1.0
    for k in range(n_coarse):
        dw = sq_f * (zs[2 * k] + zs[2 * k + 1])
        xc *= (1.0 + mu * dt_c + sigma * dw)
    sum_f += x; sum_c += xc
mean_f = sum_f / 1000.0
print("sample mean of X_1 over 1000 paths = " + format(mean_f, ".4f"))

