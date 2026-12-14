def egcd(a, b):
    if b == 0: return (a, 1, 0)
    g, x1, y1 = egcd(b, a % b)
    return (g, y1, x1 - (a // b) * y1)
def modinv(a, m):
    g, x, _ = egcd(a % m, m)
    assert g == 1, "no inverse"
    return x % m
def ec_add(P, Q, a, p):
    if P is None: return Q
    if Q is None: return P
    x1, y1 = P; x2, y2 = Q
    if x1 == x2 and (y1 + y2) % p == 0: return None
    if P == Q:
        if y1 % p == 0: return None
        lam = (3 * x1 * x1 + a) * modinv(2 * y1, p) % p
    else:
        lam = (y2 - y1) * modinv((x2 - x1) % p, p) % p
    x3 = (lam * lam - x1 - x2) % p
    y3 = (lam * (x1 - x3) - y1) % p
    return (x3, y3)
def ec_mul(k, P, a, p):
    R = None; Q = P
    while k > 0:
        if k & 1: R = ec_add(R, Q, a, p)
        Q = ec_add(Q, Q, a, p); k >>= 1
    return R
def ec_oncurve(a, b, p, x, y):
    return (y * y) % p == (x * x * x + a * x + b) % p
def fmt_pt(P):
    return "the point at infinity" if P is None else f"({P[0]}, {P[1]})"
ok=ec_oncurve(2,3,7,2,1)
print(f"the point (2, 1) {'lies on' if ok else 'does not lie on'} y squared = x cubed + 2x + 3 over F_7")
