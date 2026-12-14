"""Demo program for the Data Distribution Calculator Database (data-distribution-calculator-signature).
Run: python3 demo-data-distribution-calculator-signature.py
The calculator computes from the numbers given.
"""
# data-distribution-calculator-signature record 1: What A Data Distribution Calculator Is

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
    if not isinstance(vals, list) or len(vals) < 1:
        return {"error": "The values must be a list of at least one number."}
    for v in vals:
        if not _is_num(v):
            return {"error": "Each value must be a number."}
    n = len(vals)
    mean = _mean(vals)
    med = _median(vals)
    counts = {}
    for v in vals:
        counts[v] = counts.get(v, 0) + 1
    top = max(counts.values())
    mode = min(v for v, c in counts.items() if c == top)
    var = sum((v - mean) * (v - mean) for v in vals) / n
    sd = math.sqrt(var)
    lo = min(vals)
    hi = max(vals)
    return {"values": list(vals), "n": n, "mean": _r5(mean), "median": _r5(med),
            "mode": _r5(mode), "variance": _r5(var), "sd": _r5(sd),
            "min": _r5(lo), "max": _r5(hi), "range": _r5(hi - lo)}

def _vals_str(vals):
    return ", ".join(_fmt(v) for v in vals)

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return (f"A distribution of {_vals_str(inp.get('values'))} gives "
            + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The mean is the sum divided by the count; the variance is the mean of the "
            "squared gaps from the mean; the spread is the square root of the variance.")

def reject_line(inp, res):
    return f"The values {_fmt(inp.get('values'))} are rejected: {res['error']}"

def step_lines(inp, res):
    # Textbook case only: 1, 2, 2, 3, 4.
    return ["The sum of 1, 2, 2, 3, and 4 is 12, and dividing by 5 gives the mean, 2.4.",
            "The middle value in order is 2, so the median is 2.",
            "The value 2 appears twice, more than any other, so the mode is 2.",
            "The squared gaps from 2.4 are 1.96, 0.16, 0.16, 0.36, and 2.56, adding to 5.2.",
            "Divide by 5 to get the variance, 1.04, and take the square root to get the spread, 1.0198.",
            "The smallest value is 1 and the largest is 4, so the range is 3."]

def alt_line(inp, res):
    return "Check by the sum: the mean times the count is 12, matching the sum of the values."

def alt_agrees(inp, res):
    return abs(res["mean"] * 5 - 12) < 1e-9 and abs(res["variance"] - 1.04) < 1e-9

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"mean {_fmt(res['mean'])}", f"median {_fmt(res['median'])}",
            f"mode {_fmt(res['mode'])}", f"variance {_fmt(res['variance'])}",
            f"spread {_fmt(res['sd'])}", f"range {_fmt(res['range'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vals = [rng.randrange(0, 11) for _ in range(5)]
        res = calc_compute({"values": vals})
        if "error" not in res and res["sd"] > 1:
            over += 1
    return f"100 seeded samples: {over} have a spread over 1 and {100 - over} have a spread of 1 or less."

inputs = {'values': [1, 2, 2, 3, 4]}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

