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
rng = make_rng(777)
total = 0
first = 0
for p in range(2000):
    s = 0
    for _ in range(10):
        s += 1 if rng() < 0.5 else -1
    total += s
    if p < 1000: first += s
mean = total / 2000
print("sample mean of S_10 over 2000 paths = " + format(mean, ".4f"))

