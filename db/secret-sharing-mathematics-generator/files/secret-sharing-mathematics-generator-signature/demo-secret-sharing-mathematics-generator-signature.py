def shamir_shares(s, coeffs, n, p):
    out = []
    for x in range(1, n + 1):
        y = s
        for i, c in enumerate(coeffs, start=1):
            y = (y + c * pow(x, i, p)) % p
        out.append((x, y))
    return out
def modinv(a, m):
    def egcd(a, b):
        if b == 0: return (a, 1, 0)
        g, x1, y1 = egcd(b, a % b)
        return (g, y1, x1 - (a // b) * y1)
    g, x, _ = egcd(a % m, m)
    assert g == 1, "no inverse"
    return x % m
def lagrange0(shares, p):
    s = 0
    for i, (xi, yi) in enumerate(shares):
        num = 1; den = 1
        for j, (xj, _) in enumerate(shares):
            if i == j: continue
            num = num * (-xj) % p
            den = den * (xi - xj) % p
        s = (s + yi * num * modinv(den, p)) % p
    return s
print(f"shares of secret 7 are {', '.join('(%d, %d)' % t for t in shamir_shares(7,[3],3,11))}")
