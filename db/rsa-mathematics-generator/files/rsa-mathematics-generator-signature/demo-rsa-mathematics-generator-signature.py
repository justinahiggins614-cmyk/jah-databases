def egcd(a, b):
    if b == 0: return (a, 1, 0)
    g, x1, y1 = egcd(b, a % b)
    return (g, y1, x1 - (a // b) * y1)
def modinv(a, m):
    g, x, _ = egcd(a % m, m)
    assert g == 1, "no inverse"
    return x % m
n=11*13
phi=(11-1)*(13-1)
d=modinv(7,phi)
print(f"with p = 11, q = 13 and e = 7, n = {n}, phi = {phi} and d = {d}")
