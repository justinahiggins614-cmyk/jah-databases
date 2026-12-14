def dlog(g, h, p):
    v = 1
    for x in range(p):
        if v == h: return x
        v = v * g % p
    return None
def order(g, p):
    v = 1
    for x in range(1, p + 1):
        v = v * g % p
        if v == 1: return x
    return None
def powers(g, p, k):
    out = []; v = 1
    for _ in range(k):
        v = v * g % p; out.append(v)
    return out
x=dlog(2,8,11)
if x is None:
    print('there is no x with 2 to the power x = 8 mod 11, because 8 is not a power of 2')
else:
    print(f'the discrete logarithm of 8 base 2 mod 11 is {x}')
