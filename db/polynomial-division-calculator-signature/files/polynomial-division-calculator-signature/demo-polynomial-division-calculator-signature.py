"""Demo program for the Polynomial Division Calculator Database (polynomial-division-calculator-signature).
Run: python3 demo-polynomial-division-calculator-signature.py
"""
dividend = [1, 5, 6]
divisor = [1, 2]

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
if all(x == 0 for x in divisor):
    print("the divisor must not be zero: the input is rejected")
    print("Answer: rejected")
else:
    div = [Fraction(x) for x in dividend]
    dvs = [Fraction(x) for x in divisor]
    while len(dvs) > 1 and dvs[0] == 0:
        dvs.pop(0)
    while len(div) > 1 and div[0] == 0:
        div.pop(0)
    if all(x == 0 for x in div):
        q, r = [Fraction(0)], [Fraction(0)]
    elif len(div) < len(dvs):
        q, r = [Fraction(0)], div
    else:
        q = [Fraction(0)] * (len(div) - len(dvs) + 1)
        rem = list(div)
        for i in range(len(q)):
            coef = rem[i] / dvs[0]
            q[i] = coef
            for j in range(len(dvs)):
                rem[i + j] -= coef * dvs[j]
        r = rem[len(q):]
        while len(r) > 1 and r[0] == 0:
            r.pop(0)
        if not r:
            r = [Fraction(0)]
    print("Divide the leading terms until the degree runs out.")
    print("Multiply the divisor by the quotient and subtract: the leftover is " + fmt_poly(r) + ".")
    print("Answer: (" + fmt_poly(dividend) + ") / (" + fmt_poly(divisor) + ") = quotient " + fmt_poly(q) + " remainder " + fmt_poly(r))

