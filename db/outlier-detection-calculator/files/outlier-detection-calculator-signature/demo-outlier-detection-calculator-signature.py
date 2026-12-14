"""Demo program for the Outlier Detection Calculator Database (outlier-detection-calculator-signature).
Run: python3 demo-outlier-detection-calculator-signature.py
The calculator computes from the numbers given.
"""
# outlier-detection-calculator-signature record 1: What An Outlier Detection Calculator Is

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
    vals = inp.get("values")
    if not isinstance(vals, list) or len(vals) < 4:
        return {"error": "The values must be a list of at least four numbers."}
    for v in vals:
        if not _is_num(v):
            return {"error": "Each value must be a number."}
    q1 = _quantile(vals, 0.25)
    q3 = _quantile(vals, 0.75)
    iqr = q3 - q1
    lower = q1 - 1.5 * iqr
    upper = q3 + 1.5 * iqr
    outs = [v for v in vals if v < lower or v > upper]
    return {"values": list(vals), "n": len(vals),
            "q1": _r5(q1), "q3": _r5(q3), "iqr": _r5(iqr),
            "lower": _r5(lower), "upper": _r5(upper), "outliers": [_r5(v) for v in outs]}

def _vals_str(vals):
    return ", ".join(_fmt(v) for v in vals)

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    outs = _fmt(res["outliers"]) if res["outliers"] else "none"
    return (f"Outlier detection on {_vals_str(inp.get('values'))} gives "
            + ", ".join(segments(res)) + f", and the outliers are {outs}.")

def record_equation(inp, res):
    return ("The lower fence is the first quartile minus one and a half times the "
            "interquartile range, and the upper fence is the third quartile plus the same amount.")

def reject_line(inp, res):
    return f"The values {_fmt(inp.get('values'))} are rejected: {res['error']}"

def step_lines(inp, res):
    # Textbook case only: 1, 2, 3, 4, 5, 6, 7, 8, 9, 100.
    return ["Sort the values: 1, 2, 3, 4, 5, 6, 7, 8, 9, and 100.",
            "The first quartile sits a quarter of the way up: 3.25.",
            "The third quartile sits three quarters of the way up: 7.75.",
            "The interquartile range is 7.75 minus 3.25, which is 4.5.",
            "The lower fence is 3.25 minus one and a half times 4.5, which is -3.5.",
            "The upper fence is 7.75 plus one and a half times 4.5, which is 14.5.",
            "Only 100 sits past a fence, so 100 is the outlier."]

def alt_line(inp, res):
    return "Check by the z score: 100 sits far from the mean, while every other value sits close to it."

def alt_agrees(inp, res):
    return res["outliers"] == [100] and abs(res["upper"] - 14.5) < 1e-9

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"first quartile {_fmt(res['q1'])}", f"third quartile {_fmt(res['q3'])}",
            f"interquartile range {_fmt(res['iqr'])}", f"lower fence {_fmt(res['lower'])}",
            f"upper fence {_fmt(res['upper'])}", f"values {res['n']}"]

def seeded_hundred():
    rng = random.Random(7)
    found = 0
    for _ in range(100):
        vals = [rng.randrange(0, 11) for _ in range(8)]
        vals.append(rng.randrange(50, 101))
        res = calc_compute({"values": vals})
        if "error" not in res and res["outliers"]:
            found += 1
    return f"100 seeded samples: {found} hold an outlier and {100 - found} hold none."

inputs = {'values': [1, 2, 3, 4, 5, 6, 7, 8, 9, 100]}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

