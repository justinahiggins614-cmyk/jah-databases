"""Demo program for the Partial Fraction Calculator Database (partial-fraction-calculator-signature).
Run: python3 demo-partial-fraction-calculator-signature.py
"""
num = [5, 9]
r1 = 1
r2 = 2

def fmt_frac(fr):
    from fractions import Fraction
    fr = Fraction(fr)
    return str(fr.numerator) if fr.denominator == 1 else str(fr.numerator) + "/" + str(fr.denominator)
def fmt_poly(coeffs):
    from fractions import Fraction
    cs = [Fraction(x) for x in coeffs]
    while len(cs) > 1 and cs[0] == 0:
        cs.pop(0)
    if all(x == 0 for x in cs):
        return "0"
    n = len(cs) - 1
    out = ""
    for i, cc in enumerate(cs):
        power = n - i
        if cc == 0:
            continue
        neg = cc < 0
        ac = abs(cc)
        if power == 0:
            term = fmt_frac(ac)
        elif power == 1:
            term = "x" if ac == 1 else fmt_frac(ac) + "x"
        else:
            term = "x^" + str(power) if ac == 1 else fmt_frac(ac) + "x^" + str(power)
        if out == "":
            out = ("-" if neg else "") + term
        else:
            out += ("-" if neg else "+") + term
    return out
def divisors(n):
    if n == 0:
        return [1, -1]
    out = []
    for d in range(1, abs(n) + 1):
        if n % d == 0:
            out.append(d)
            out.append(-d)
    return out
def fmt_factor(u, v):
    core = "x" if u == 1 else ("-x" if u == -1 else str(u) + "x")
    if v == 0:
        return "(" + core + ")"
    return "(" + core + ("+" if v > 0 else "-") + str(abs(v)) + ")"
def prim(u, v):
    import math
    g = math.gcd(abs(u), abs(v))
    uu, vv = u // g, v // g
    if uu < 0:
        return (-g, -uu, -vv)
    return (g, uu, vv)

from fractions import Fraction
def den(r):
    if r == 0:
        return "(x)"
    return "(x+" + str(r) + ")" if r >= 0 else "(x-" + str(abs(r)) + ")"
if r1 == r2:
    print("partial fractions need two different factors: the input is rejected")
    print("Answer: rejected")
else:
    a, b = num
    if a == 0 and b == 0:
        print("The top is 0, so the whole fraction is 0.")
        print("Answer: 0")
    else:
        A = Fraction(b - a * r1, r2 - r1)
        B = Fraction(a) - A
        d1, d2 = den(r1), den(r2)
        terms = []
        if A != 0:
            terms.append((A, d1))
        if B != 0:
            terms.append((B, d2))
        body = '0'
        if terms:
            body = ''
            for i, (coef, dn) in enumerate(terms):
                piece = fmt_frac(coef) + '/' + dn
                if i == 0:
                    body = piece
                else:
                    body += (' + ' if coef > 0 else ' - ') + (fmt_frac(abs(coef)) + '/' + dn if coef < 0 else piece)
        print("Write A/" + d1 + " + B/" + d2 + " and match the top: A + B = " + str(a) + ", A * " + str(r2) + " + B * " + str(r1) + " = " + str(b) + ".")
        print("Solving gives A = " + fmt_frac(A) + " and B = " + fmt_frac(B) + ".")
        print("Answer: (" + fmt_poly([a, b]) + ")/(" + d1 + d2 + ") = " + body)

