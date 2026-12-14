"""Demo program for the Factoring Calculator Database (factoring-calculator-signature).
Run: python3 demo-factoring-calculator-signature.py
"""
a = 1
b = 5
c = 6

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

poly = fmt_poly([a, b, c])
hit = None
for u1 in divisors(a):
    u2 = a // u1
    for v1 in divisors(c):
        if c % v1 != 0:
            continue
        v2 = c // v1
        if u1 * v2 + u2 * v1 == b:
            hit = (u1, v1, u2, v2)
            break
    if hit:
        break
if hit is None:
    disc = b * b - 4 * a * c
    print("No two whole-number factors multiply to " + str(a) + " and " + str(c) + " with the middle sum " + str(b) + ".")
    print("The discriminant is " + str(disc) + ", which is not a square.")
    print("Answer: " + poly + " is unfactorable over the integers")
else:
    u1, v1, u2, v2 = hit
    l1, w1, z1 = prim(u1, v1)
    l2, w2, z2 = prim(u2, v2)
    lead = l1 * l2
    body = fmt_factor(w1, z1) + fmt_factor(w2, z2)
    if lead != 1:
        body = str(lead) + body
    print("Find whole numbers with " + str(u1) + " * " + str(u2) + " = " + str(a) + ", " + str(v1) + " * " + str(v2) + " = " + str(c) + " and " + str(u1) + " * " + str(v2) + " + " + str(u2) + " * " + str(v1) + " = " + str(b) + ".")
    print("Multiply them out to check: " + body + " expands to " + poly + ".")
    print("Answer: " + poly + " = " + body)

