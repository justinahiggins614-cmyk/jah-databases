"""Demo program for the Information Theory Calculator Database (information-theory-calculator-signature).
Run: python3 demo-information-theory-calculator-signature.py
The calculator computes from the numbers given.
"""
# information-theory-calculator-signature record 1: What An Information Theory Calculator Is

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

def _is_int(v):
    return isinstance(v, int) and not isinstance(v, bool)

def _mean(xs):
    return sum(xs) / len(xs)

def _median(xs):
    s = sorted(xs)
    n = len(s)
    if n % 2 == 1:
        return s[n // 2]
    return (s[n // 2 - 1] + s[n // 2]) / 2.0

def _quantile(xs, q):
    s = sorted(xs)
    pos = (len(s) - 1) * q
    lo = int(pos)
    frac = pos - lo
    if lo + 1 >= len(s):
        return s[lo]
    return s[lo] + frac * (s[lo + 1] - s[lo])

def _solve(A, b):
    n = len(A)
    M = [list(A[i]) + [b[i]] for i in range(n)]
    for col in range(n):
        piv = col
        for r in range(col + 1, n):
            if abs(M[r][col]) > abs(M[piv][col]):
                piv = r
        if abs(M[piv][col]) < 1e-12:
            return None
        M[col], M[piv] = M[piv], M[col]
        for r in range(col + 1, n):
            f = M[r][col] / M[col][col]
            for c in range(col, n + 1):
                M[r][c] -= f * M[col][c]
    x = [0.0] * n
    for i in range(n - 1, -1, -1):
        s = M[i][n]
        for j in range(i + 1, n):
            s -= M[i][j] * x[j]
        x[i] = s / M[i][i]
    return x

def _betacf(a, b, x):
    MAXIT = 200
    EPS = 0.0000003
    FPMIN = 1e-300
    qab = a + b
    qap = a + 1.0
    qam = a - 1.0
    c = 1.0
    d = 1.0 - qab * x / qap
    if abs(d) < FPMIN:
        d = FPMIN
    d = 1.0 / d
    h = d
    for m in range(1, MAXIT + 1):
        m2 = 2 * m
        aa = m * (b - m) * x / ((qam + m2) * (a + m2))
        d = 1.0 + aa * d
        if abs(d) < FPMIN:
            d = FPMIN
        c = 1.0 + aa / c
        if abs(c) < FPMIN:
            c = FPMIN
        d = 1.0 / d
        h *= d * c
        aa = -(a + m) * (qab + m) * x / ((a + m2) * (qap + m2))
        d = 1.0 + aa * d
        if abs(d) < FPMIN:
            d = FPMIN
        c = 1.0 + aa / c
        if abs(c) < FPMIN:
            c = FPMIN
        d = 1.0 / d
        dele = d * c
        h *= dele
        if abs(dele - 1.0) < EPS:
            break
    return h

def _betai(a, b, x):
    if x <= 0:
        return 0.0
    if x >= 1:
        return 1.0
    bt = math.exp(math.lgamma(a + b) - math.lgamma(a) - math.lgamma(b)
                  + a * math.log(x) + b * math.log(1.0 - x))
    if x < (a + 1.0) / (a + b + 2.0):
        return bt * _betacf(a, b, x) / a
    return 1.0 - bt * _betacf(b, a, 1.0 - x) / b

def _t_pvalue(t, df):
    return _betai(df / 2.0, 0.5, df / (df + t * t))

def _sigmoid(z):
    if z >= 0:
        return 1.0 / (1.0 + math.exp(-z))
    ez = math.exp(z)
    return ez / (1.0 + ez)

def _lcg(state):
    return (1664525 * state + 1013904223) & 0xFFFFFFFF

def _entropy(ps, base):
    tot = 0.0
    lb = math.log(base)
    for p in ps:
        if p > 0:
            tot -= p * math.log(p) / lb
    return tot

def _linfit(xs, ys):
    n = len(xs)
    mx = _mean(xs)
    my = _mean(ys)
    num = sum((x - mx) * (y - my) for x, y in zip(xs, ys))
    den = sum((x - mx) * (x - mx) for x in xs)
    if den == 0:
        return None
    slope = num / den
    return slope, my - slope * mx

def _logistic_fit(xs, ys, lam=0.01, iters=100):
    b0 = 0.0
    b1 = 0.0
    for _ in range(iters):
        g0 = 0.0
        g1 = 0.0
        h00 = 0.0
        h01 = 0.0
        h11 = 0.0
        for x, y in zip(xs, ys):
            p = _sigmoid(b0 + b1 * x)
            w = p * (1.0 - p)
            d = y - p
            g0 += d
            g1 += d * x
            h00 += w
            h01 += w * x
            h11 += w * x * x
        g1 -= lam * b1
        h11 += lam
        det = h00 * h11 - h01 * h01
        if abs(det) < 1e-300:
            break
        s0 = (h11 * g0 - h01 * g1) / det
        s1 = (h00 * g1 - h01 * g0) / det
        b0 += s0
        b1 += s1
        if abs(s0) < 1e-12 and abs(s1) < 1e-12:
            break
    return b0, b1

def _ols2(xs, ys):
    # Multiple regression with two predictors plus an intercept, by the
    # normal equations: (X'X) beta = X'y, solved by Gaussian elimination.
    n = len(xs)
    XtX = [[0.0] * 3 for _ in range(3)]
    Xty = [0.0] * 3
    for (x1, x2), y in zip(xs, ys):
        row = [1.0, x1, x2]
        for i in range(3):
            Xty[i] += row[i] * y
            for j in range(3):
                XtX[i][j] += row[i] * row[j]
    beta = _solve(XtX, Xty)
    if beta is None:
        return None
    mean_y = _mean(ys)
    sse = 0.0
    sst = 0.0
    for (x1, x2), y in zip(xs, ys):
        pred = beta[0] + beta[1] * x1 + beta[2] * x2
        sse += (y - pred) * (y - pred)
        sst += (y - mean_y) * (y - mean_y)
    if sst == 0:
        r2 = 1.0 if sse == 0 else 0.0
    else:
        r2 = 1.0 - sse / sst
    return beta[0], beta[1], beta[2], r2, sse


def calc_compute(inp):
    j = inp.get("joint")
    if (not isinstance(j, list) or len(j) != 2
            or not all(isinstance(r, list) and len(r) == 2 for r in j)):
        return {"error": "The joint table must be two rows of two numbers each."}
    for r in j:
        for v in r:
            if not _is_num(v) or v < 0 or v > 1:
                return {"error": "Each cell must be a number from zero to one."}
    if abs(sum(sum(r) for r in j) - 1.0) > 1e-9:
        return {"error": "The cells must add to one."}
    px = [j[0][0] + j[0][1], j[1][0] + j[1][1]]
    py = [j[0][0] + j[1][0], j[0][1] + j[1][1]]
    hx = _entropy(px, 2)
    hy = _entropy(py, 2)
    flat = [j[0][0], j[0][1], j[1][0], j[1][1]]
    hxy = _entropy(flat, 2)
    mi = hx + hy - hxy
    if mi < 0 and mi > -1e-9:
        mi = 0.0
    return {"joint": [[r[0], r[1]] for r in j],
            "hx": _r5(hx), "hy": _r5(hy), "hxy": _r5(hxy), "mi": _r5(mi)}

def _joint_str(j):
    return "[[" + _fmt(j[0][0]) + ", " + _fmt(j[0][1]) + "], [" + _fmt(j[1][0]) + ", " + _fmt(j[1][1]) + "]]"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return (f"Information theory on {_joint_str(inp.get('joint'))} gives "
            + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The mutual information is the entropy of the first variable plus the "
            "entropy of the second, minus the entropy of the pair.")

def reject_line(inp, res):
    return f"The joint table {_fmt(inp.get('joint'))} is rejected: {res['error']}"

def step_lines(inp, res):
    # Textbook case only: [[0.25, 0.25], [0.25, 0.25]].
    return ["Each row adds to a half, so the first variable holds 1 bit.",
            "Each column adds to a half, so the second variable holds 1 bit.",
            "The four cells are equal, so the pair holds 2 bits.",
            "The mutual information is 1 plus 1 minus 2, which is 0: the variables are independent."]

def alt_line(inp, res):
    return "Check by independence: each cell is a half times a half, which is a quarter."

def alt_agrees(inp, res):
    return abs(res["mi"] - 0) < 1e-9 and abs(res["hxy"] - 2) < 1e-9

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"first entropy {_fmt(res['hx'])}", f"second entropy {_fmt(res['hy'])}",
            f"joint entropy {_fmt(res['hxy'])}", f"mutual information {_fmt(res['mi'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(1, 10) / 10.0
        j = [[a, 0], [0, 1 - a]]
        res = calc_compute({"joint": j})
        if "error" not in res and res["mi"] > 0.1:
            over += 1
    return f"100 seeded tables: {over} share more than 0.1 bits and {100 - over} share 0.1 bits or less."

inputs = {'joint': [[0.25, 0.25], [0.25, 0.25]]}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

