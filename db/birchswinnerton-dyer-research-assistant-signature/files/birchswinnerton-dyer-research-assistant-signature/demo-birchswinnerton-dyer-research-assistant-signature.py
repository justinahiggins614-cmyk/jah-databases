"""Demo program for the Birch–Swinnerton-Dyer Research Assistant Database (birchswinnerton-dyer-research-assistant-signature).
Run: python3 demo-birchswinnerton-dyer-research-assistant-signature.py
"""
label = "Birch-Swinnerton-Dyer curve 25: y squared equals x cubed plus -6 x plus 6"
print("record:", label)
formula = "-16*(4*(-6)^3+27*(6)^2)"
print("formula:", formula)
a = -6
b = 6
delta = -16*(4*a*a*a+27*b*b)
print("a:", a)
print("b:", b)
print("discriminant:", delta)
jinv = -1728*(4*a)**3/delta
print("j-invariant:", jinv)
def legendre(v, p):
    v %= p
    if v == 0: return 0
    r = pow(v, (p-1)//2, p)
    return 1 if r == 1 else -1
def points(p):
    n = 0
    for x in range(p):
        n += 1 + legendre((x*x*x + a*x + b) % p, p)
    return n
primes = []
for p in (5, 7, 11, 13, 17, 19, 23, 29, 31):
    if delta % p != 0:
        primes.append(p)
    if len(primes) == 3: break
partial = 1.0
for p in primes:
    n = points(p)
    ap = p + 1 - n
    print("prime:", p)
    print("points mod prime:", n)
    print("trace:", ap)
    partial *= p/(p - ap + 1)
print("partial product:", partial)
partial2 = 1.0
for p in primes:
    cnt = 0
    for x in range(p):
        f = (x*x*x + a*x + b) % p
        for y in range(p):
            if (y*y) % p == f: cnt += 1
    ap = p + 1 - cnt
    partial2 *= p/(p - ap + 1)
print("partial product second method:", partial2)
print("value:", delta)
print("second method value:", -16*(4*(a**3)+27*(b**2)))
print("methods agree:", delta == -16*(4*(a**3)+27*(b**2)) and abs(partial - partial2) < 0.000000001)
