def egcd(a, b):
    if b == 0: return (a, 1, 0)
    g, s, t = egcd(b, a % b)
    return (g, t, s - (a // b) * t)
g, s, t = egcd(48, 18)
print(f'gcd = {g}; witness: {s}*48 + {t}*18 = {s*48 + t*18}')

