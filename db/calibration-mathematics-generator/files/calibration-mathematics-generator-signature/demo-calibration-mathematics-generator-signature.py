from fractions import Fraction
from math import sqrt, isqrt
def fr(x):
    x = Fraction(x)
    if x.denominator == 1:
        return str(x.numerator)
    return f"{x.numerator}/{x.denominator}"
def f6(x):
    s = int(x * 1000000 + 0.5)
    return f"{s // 1000000}.{s % 1000000:06d}"
def dec(x):
    x = Fraction(x)
    n, d = x.numerator, x.denominator
    if d == 1:
        return str(n)
    a = 0
    while d % 2 == 0:
        d //= 2
        a += 1
    b = 0
    while d % 5 == 0:
        d //= 5
        b += 1
    if d != 1:
        return fr(x)
    places = max(a, b)
    scaled = abs(n) * (2 ** (places - a)) * (5 ** (places - b))
    s = str(scaled).rjust(places + 1, '0')
    return ('-' if n < 0 else '') + s[:-places] + '.' + s[-places:]
def sci(m, e):
    neg = m < 0
    m = abs(m)
    d = str(m)
    tz = len(d) - len(d.rstrip('0'))
    d = d.rstrip('0')
    exp = e + tz + len(d) - 1
    core = d if len(d) == 1 else d[0] + '.' + d[1:]
    return ('-' if neg else '') + core + 'e' + str(exp)
def fmtDec(x, places):
    x = Fraction(x)
    scale = 10 ** places
    scaled = x * scale
    n = (2 * scaled.numerator + scaled.denominator) // (2 * scaled.denominator)
    s = str(n).rjust(places + 1, '0')
    if places == 0:
        return s
    return s[:-places] + '.' + s[-places:]
def round_sig(s, n):
    v = Fraction(s)
    av = abs(v)
    d = 0
    if av >= 1:
        while av >= 10 ** (d + 1):
            d += 1
    else:
        while av < 10 ** d:
            d -= 1
    places = n - 1 - d
    if places >= 0:
        return fmtDec(v, places)
    unit = 10 ** (-places)
    q = v / unit
    r = (2 * q.numerator + q.denominator) // (2 * q.denominator)
    return str(r * unit)
def sigfigs(s):
    t = s.lstrip('-').lstrip('+')
    if '.' in t:
        digits = t.replace('.', '').lstrip('0')
        return len(digits) if digits else 0
    digits = t.lstrip('0').rstrip('0')
    return len(digits) if digits else 0
pts = [(0, 1), (1, 3), (2, 5), (3, 7)]
n = len(pts)
sx = sum(Fraction(x) for x, y in pts)
sy = sum(Fraction(y) for x, y in pts)
sxy = sum(Fraction(x) * Fraction(y) for x, y in pts)
sx2 = sum(Fraction(x) * Fraction(x) for x, y in pts)
slope = (n * sxy - sx * sy) / (n * sx2 - sx * sx)
intercept = (sy - slope * sx) / n
print("slope = " + fr(slope) + ", intercept = " + fr(intercept))

