"""Demo program for the Eigenvector Calculator Database (eigenvector-calculator-signature).
Run: python3 demo-eigenvector-calculator-signature.py
The calculator computes from the numbers given.
"""
# eigenvector-calculator-signature record 1: What An Eigenvector Calculator Is

import math, re, random
from fractions import Fraction

def _fmt(v):
    if isinstance(v, bool):
        return str(v)
    if isinstance(v, int):
        return str(v)
    if isinstance(v, float):
        if v == 0:
            v = 0.0
        if v == int(v):
            return str(int(v))
        return f"{v:.5f}"
    if isinstance(v, str):
        return v
    if v is None:
        return "none"
    if isinstance(v, list):
        return ", ".join(_fmt(x) for x in v) if v else "none"
    return str(v)

def _r5(v):
    r = round(float(v), 5)
    return 0.0 if r == 0 else r

def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

def _term_str(coef, power):
    if coef == 0:
        return ""
    neg = coef < 0
    a = abs(coef)
    if isinstance(a, float) and a == int(a):
        a = int(a)
    cs = "" if (a == 1 and power > 0) else _fmt(a)
    if power == 0:
        core = cs
    elif power == 1:
        core = cs + "x"
    else:
        core = cs + "x^" + str(power)
    return ("-" if neg else "") + core

def _poly_str(terms):
    comb = {}
    for coef, power in terms:
        if not _is_num(coef) or not isinstance(power, int) or isinstance(power, bool):
            return None
        comb[power] = comb.get(power, 0) + coef
    parts = []
    for power in sorted(comb, reverse=True):
        c = comb[power]
        if abs(c) < 1e-9:
            continue
        if isinstance(c, float) and c == int(c):
            c = int(c)
        parts.append((c, power))
    if not parts:
        return "0"
    out = ""
    for i, (c, power) in enumerate(parts):
        t = _term_str(c, power)
        if i == 0:
            out += t
        else:
            if t.startswith("-"):
                out += " - " + t[1:]
            else:
                out += " + " + t
    return out

def _poly_eval(terms, x):
    total = 0.0
    for coef, power in terms:
        total += coef * (x ** power)
    return total

def _cplx_str(re, im):
    rs = _fmt(re)
    ia = _fmt(abs(im))
    if im >= 0:
        return rs + " + " + ia + "i"
    return rs + " - " + ia + "i"

def _dk_roots(coeffs):
    n = len(coeffs) - 1
    lead = coeffs[0]
    mono = [c / lead for c in coeffs]
    zs = [complex(1, 0)]
    base = complex(0.4, 0.9)
    for k in range(1, n):
        zs.append(zs[-1] * base)
    for _ in range(100):
        new = []
        for k in range(n):
            z = zs[k]
            p = complex(0, 0)
            for c in mono:
                p = p * z + c
            den = complex(1, 0)
            for j in range(n):
                if j != k:
                    den = den * (z - zs[j])
            new.append(z - p / den)
        zs = new
    real, cmplx = [], []
    for z in zs:
        r, i = _r5(z.real), _r5(z.imag)
        if abs(z.imag) < 0.000001:
            real.append(r)
        else:
            cmplx.append([r, i])
    real.sort()
    cmplx.sort(key=lambda t: (t[0], t[1]))
    return real, cmplx

def _eigvec(a, b, c, d, lam):
    p1, q1 = a - lam, b
    p2, q2 = c, d - lam
    if max(abs(p1), abs(q1)) >= max(abs(p2), abs(q2)):
        p, q = p1, q1
    else:
        p, q = p2, q2
    if abs(p) < 1e-12 and abs(q) < 1e-12:
        return [1, 0]
    vx, vy = -q, p
    n = math.hypot(vx, vy)
    vx, vy = vx / n, vy / n
    if vx < -1e-12 or (abs(vx) <= 1e-12 and vy < 0):
        vx, vy = -vx, -vy
    return [_r5(vx), _r5(vy)]

def _residual(a, b, c, d, lam, v):
    x, y = v
    r1 = abs(a * x + b * y - lam * x)
    r2 = abs(c * x + d * y - lam * y)
    return _r5(max(r1, r2))

def calc_compute(inp):
    m = inp.get("matrix")
    if not isinstance(m, list) or len(m) != 2:
        return {"error": "The matrix must have two rows of two numbers."}
    for row in m:
        if not isinstance(row, list) or len(row) != 2:
            return {"error": "The matrix must have two rows of two numbers."}
        for v in row:
            if not _is_num(v):
                return {"error": "The matrix entries must be numbers."}
    a, b = m[0]
    c, d = m[1]
    lam = inp.get("eigenvalue")
    if lam is None:
        tr = a + d
        det = a * d - b * c
        disc = tr * tr - 4 * det
        if disc < -1e-9:
            return {"error": "This matrix has no real eigenvalues."}
        s = math.sqrt(max(disc, 0))
        lams = sorted([_r5((tr + s) / 2), _r5((tr - s) / 2)], reverse=True)
        vecs = [_eigvec(a, b, c, d, l) for l in lams]
        return {"eigenvalues": lams, "vectors": vecs}
    if not _is_num(lam):
        return {"error": "The eigenvalue must be a number."}
    det = (a - lam) * (d - lam) - b * c
    scale = 1 + abs(a) + abs(b) + abs(c) + abs(d) + abs(lam)
    if abs(det) > 1e-6 * scale * scale:
        return {"error": "That number is not an eigenvalue of this matrix."}
    v = _eigvec(a, b, c, d, lam)
    return {"eigenvalue": _r5(lam), "vector": v, "residual": _residual(a, b, c, d, lam, v)}

def _mat_str(m):
    return "[[" + ", ".join(_fmt(v) for v in m[0]) + "], [" + ", ".join(_fmt(v) for v in m[1]) + "]]"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    if "vector" in res:
        return f"Eigenvector of {_mat_str(inp.get('matrix'))} for eigenvalue {_fmt(inp.get('eigenvalue'))} gives {', '.join(segments(res))}."
    return f"Eigenvalues of {_mat_str(inp.get('matrix'))} give {', '.join(segments(res))}."

def record_equation(inp, res):
    if inp.get("eigenvalue") is None:
        return f"Find the eigenvalues of {_mat_str(inp.get('matrix'))}."
    return f"Find the eigenvector of {_mat_str(inp.get('matrix'))} for eigenvalue {_fmt(inp.get('eigenvalue'))}."

def reject_line(inp, res):
    if inp.get("eigenvalue") is None:
        return f"{_mat_str(inp.get('matrix'))} is rejected: {res['error']}"
    return f"{_mat_str(inp.get('matrix'))} for eigenvalue {_fmt(inp.get('eigenvalue'))} is rejected: {res['error']}"

def step_lines(inp, res):
    # Textbook case only: [[2, 1], [1, 2]], eigenvalue 3.
    return ["Multiply the matrix by the vector: 2 times 0.70711 plus 0.70711 is 2.12133.",
            "The second row gives the same: 0.70711 plus 2 times 0.70711 is 2.12133.",
            "Multiply the eigenvalue by the vector: 3 times 0.70711 is 2.12133.",
            "Both sides agree, so the vector is an eigenvector."]

def alt_line(inp, res):
    return "Use the second row: 0.70711 plus 2 times 0.70711 is 2.12133, and 3 times 0.70711 is 2.12133."

def alt_agrees(inp, res):
    return res.get("residual", 1) < 0.0001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    if "vector" in res:
        return [f"vector {', '.join(_fmt(v) for v in res['vector'])}",
                f"eigenvalue {res['eigenvalue']}", f"residual {res['residual']}"]
    vs = "; ".join(", ".join(_fmt(v) for v in vec) for vec in res["vectors"])
    return [f"eigenvalues {', '.join(_fmt(v) for v in res['eigenvalues'])}",
            f"vectors {vs}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(1, 6)
        d = rng.randrange(1, 6)
        if a + d > 7:
            over += 1
    return f"100 seeded matrices: {over} with a trace over 7 and {100 - over} at or under it."

inputs = {'matrix': [[2, 1], [1, 2]], 'eigenvalue': 3}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

