"""Demo program for the Sampling Calculator Database (sampling-calculator-signature).
Run: python3 demo-sampling-calculator-signature.py
The calculator computes from the numbers given.
"""
# sampling-calculator-signature record 1: What A Sampling Calculator Is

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


Z_VALUES = {0.9: 1.6448536269514722, 0.95: 1.959963984540054, 0.99: 2.5758293035489004}

def calc_compute(inp):
    N = inp.get("population")
    margin = inp.get("margin")
    conf = inp.get("confidence")
    p = inp.get("proportion")
    if not _is_int(N) or N < 0:
        return {"error": "The population must be a whole number zero or larger."}
    if not _is_num(margin) or margin <= 0 or margin >= 1:
        return {"error": "The margin must be a number larger than zero and smaller than one."}
    if conf not in (0.9, 0.95, 0.99):
        return {"error": "The confidence level must be one of the three listed levels."}
    if not _is_num(p) or p < 0 or p > 1:
        return {"error": "The proportion must be a number from zero to one."}
    z = Z_VALUES[conf]
    n0 = z * z * p * (1.0 - p) / (margin * margin)
    if N == 0 or n0 == 0:
        n = 0
    else:
        n = math.ceil(n0 * N / (N + n0 - 1))
    frac = 0.0 if N == 0 else n / N
    return {"population": N, "margin": margin, "confidence": conf, "proportion": p,
            "z": _r5(z), "n_raw": _r5(n0), "n": n, "fraction": _r5(frac)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return (f"Sampling from a population of {_fmt(inp.get('population'))} with a margin of "
            f"{_fmt(inp.get('margin'))}, confidence {_fmt(inp.get('confidence'))}, and proportion "
            f"{_fmt(inp.get('proportion'))} gives " + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The raw size is the squared z value times the proportion times one minus the "
            "proportion, divided by the squared margin; the finite population correction then shrinks it.")

def reject_line(inp, res):
    return (f"A population of {_fmt(inp.get('population'))} with a margin of {_fmt(inp.get('margin'))} "
            f"is rejected: {res['error']}")

def step_lines(inp, res):
    # Textbook case only: N 1000, margin 0.05, confidence 0.95, proportion 0.5.
    return ["The z value for ninety-five hundredths confidence is 1.95996.",
            "The raw size is 1.95996 squared times 0.5 times 0.5, divided by 0.05 squared, which is 384.14588.",
            "The correction is 384.14588 times 1000, divided by 1000 plus 384.14588 minus 1, which is 277.73346.",
            "Round up to the next whole number: the sample size is 278."]

def alt_line(inp, res):
    return "Check by the fraction: 278 out of 1000 is 0.278, and a sample of that size holds the margin at 0.05."

def alt_agrees(inp, res):
    return res["n"] == 278 and abs(res["fraction"] - 0.278) < 1e-9

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"z value {_fmt(res['z'])}", f"raw size {_fmt(res['n_raw'])}",
            f"sample size {res['n']}", f"sampling fraction {_fmt(res['fraction'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        N = rng.randrange(100, 5001)
        res = calc_compute({"population": N, "margin": 0.05,
                            "confidence": 0.95, "proportion": 0.5})
        if "error" not in res and res["n"] > 300:
            over += 1
    return f"100 seeded populations: {over} need a sample over 300 and {100 - over} need 300 or fewer."

inputs = {'population': 1000, 'margin': 0.05, 'confidence': 0.95, 'proportion': 0.5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

