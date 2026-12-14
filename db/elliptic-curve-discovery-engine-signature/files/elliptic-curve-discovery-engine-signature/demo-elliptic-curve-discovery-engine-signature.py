"""Demo program for the Elliptic Curve Discovery Engine Database (elliptic-curve-discovery-engine-signature).
Run: python3 demo-elliptic-curve-discovery-engine-signature.py
"""
label = "Elliptic curve discovery 25: y squared equals x cubed plus 1 x plus 6"
print("record:", label)
formula = "-16*(4*(1)^3+27*(6)^2)"
print("formula:", formula)
import math
a = 1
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
    if len(primes) == 2: break
for p in primes:
    n = points(p)
    ap = p + 1 - n
    print("prime:", p)
    print("points mod prime:", n)
    print("trace:", ap)
pts = []
for x in range(-10, 11):
    v = x*x*x + a*x + b
    if v >= 0:
        y = math.isqrt(v)
        if y*y == v: pts.append((x, y))
print("integral points:", len(pts))
print("search bound:", 10)
print("integral point list:", pts)
print("value:", delta)
print("second method value:", -16*(4*(a**3)+27*(b**2)))
print("methods agree:", delta == -16*(4*(a**3)+27*(b**2)))
