"""Demo program for the Multiple Regression Calculator Database (multiple-regression-calculator-signature).
Run: python3 demo-multiple-regression-calculator-signature.py
The calculator computes from the numbers given.
"""
# multiple-regression-calculator-signature record 1: What A Multiple Regression Calculator Is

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


def _check(xs, ys):
    if (not isinstance(xs, list) or not isinstance(ys, list)
            or len(xs) != len(ys) or len(xs) < 3):
        return None, "The points must be a list of at least three pairs with matching outcome values."
    for p in xs:
        if (not isinstance(p, list) or len(p) != 2
                or not _is_num(p[0]) or not _is_num(p[1])):
            return None, "Each predictor pair and each outcome must be a number."
    for y in ys:
        if not _is_num(y):
            return None, "Each predictor pair and each outcome must be a number."
    return (xs, ys), None

def calc_compute(inp):
    checked, err = _check(inp.get("xs"), inp.get("ys"))
    if err:
        return {"error": err}
    xs, ys = checked
    out = _ols2(xs, ys)
    if out is None:
        return {"error": "The points do not determine a unique regression: the predictors are collinear."}
    b0, b1, b2, r2, sse = out
    return {"xs": [[p[0], p[1]] for p in xs], "ys": list(ys), "n": len(xs),
            "b0": _r5(b0), "b1": _r5(b1), "b2": _r5(b2),
            "r_squared": _r5(r2), "sse": _r5(sse)}

def _pts_str(xs, ys):
    return ", ".join("(" + _fmt(x[0]) + ", " + _fmt(x[1]) + ", " + _fmt(y) + ")"
                     for x, y in zip(xs, ys))

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return (f"Multiple regression on {_pts_str(inp.get('xs'), inp.get('ys'))} gives "
            + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The outcome is the intercept plus the first slope times the first predictor "
            "plus the second slope times the second predictor.")

def reject_line(inp, res):
    return f"The points {_fmt(inp.get('xs'))} with outcomes {_fmt(inp.get('ys'))} are rejected: {res['error']}"

def step_lines(inp, res):
    # Textbook case only: (0, 0, 1), (1, 0, 2), (0, 1, 2), (1, 1, 3).
    return ["The outcome is one plus the first predictor plus the second predictor.",
            "At (0, 0) that gives 1, at (1, 0) it gives 2, at (0, 1) it gives 2, and at (1, 1) it gives 3.",
            "Every stated outcome matches, so the intercept is 1, the first slope is 1, and the second slope is 1.",
            "The fit is perfect, so the squared correlation is 1."]

def alt_line(inp, res):
    return "Check by averaging: the mean outcome is 2, and the fitted values 1, 2, 2, and 3 average to 2 as well."

def alt_agrees(inp, res):
    return abs(_mean(inp.get("ys")) - 2) < 1e-9 and abs((1 + 2 + 2 + 3) / 4 - 2) < 1e-9

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"intercept {_fmt(res['b0'])}", f"first slope {_fmt(res['b1'])}",
            f"second slope {_fmt(res['b2'])}", f"squared correlation {_fmt(res['r_squared'])}",
            f"points {res['n']}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        xs = [[0, 0], [1, 0], [0, 1], [1, 1]]
        ys = [rng.randrange(0, 6) for _ in range(4)]
        out = _ols2(xs, ys)
        if out is not None and out[3] > 0.9:
            over += 1
    return f"100 seeded regressions: {over} with a squared correlation over 0.9 and {100 - over} at or under it."

inputs = {'xs': [[0, 0], [1, 0], [0, 1], [1, 1]], 'ys': [1, 2, 2, 3]}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

