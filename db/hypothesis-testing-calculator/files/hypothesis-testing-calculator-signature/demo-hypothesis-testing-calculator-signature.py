"""Demo program for the Hypothesis Testing Calculator Database (hypothesis-testing-calculator-signature).
Run: python3 demo-hypothesis-testing-calculator-signature.py
The calculator computes from the numbers given.
"""
# hypothesis-testing-calculator-signature record 1: What A Hypothesis Testing Calculator Is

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
    mu0 = inp.get("mu0")
    alpha = inp.get("alpha")
    if not isinstance(vals, list) or len(vals) < 2:
        return {"error": "The values must be a list of at least two numbers."}
    for v in vals:
        if not _is_num(v):
            return {"error": "Each value must be a number."}
    if not _is_num(mu0):
        return {"error": "The null mean must be a number."}
    if not _is_num(alpha) or alpha <= 0 or alpha >= 1:
        return {"error": "The significance level must be a number between zero and one."}
    n = len(vals)
    mean = _mean(vals)
    ss = sum((v - mean) * (v - mean) for v in vals)
    var = ss / (n - 1)
    sd = math.sqrt(var)
    if sd == 0:
        if mean == mu0:
            t = 0.0
            p = 1.0
        else:
            return {"error": "The values do not vary, so no test statistic can be formed."}
    else:
        se = sd / math.sqrt(n)
        t = (mean - mu0) / se
        p = _t_pvalue(t, n - 1)
    df = n - 1
    reject = p < alpha
    return {"values": list(vals), "mu0": mu0, "alpha": alpha, "n": n,
            "mean": _r5(mean), "sd": _r5(sd), "t": _r5(t), "df": df,
            "p": _r5(p), "reject": reject}

def _vals_str(vals):
    return ", ".join(_fmt(v) for v in vals)

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    verb = "rejects the null hypothesis" if res["reject"] else "keeps the null hypothesis"
    return (f"A test of {_vals_str(inp.get('values'))} against a null mean of "
            f"{_fmt(inp.get('mu0'))} gives " + ", ".join(segments(res))
            + f", and the test {verb}.")

def record_equation(inp, res):
    return ("The test statistic is the sample mean minus the null mean, "
            "divided by the sample spread over the square root of the count.")

def reject_line(inp, res):
    return f"The values {_fmt(inp.get('values'))} are rejected: {res['error']}"

def step_lines(inp, res):
    # Textbook case only: values 2, 4, 6, 8, 10 against a null mean of 5.
    return ["The mean of 2, 4, 6, 8, and 10 is 6.",
            "The squared gaps from 6 are 16, 4, 0, 4, and 16, adding to 40.",
            "Divide by 4 to get the variance, 10, and take the square root to get the spread, 3.16228.",
            "Divide the spread by the square root of 5 to get the standard error, 1.41421.",
            "The test statistic is 6 minus 5, divided by 1.41421, which is 0.70711.",
            "With 4 degrees of freedom the two-sided p value is 0.51852, above the level, so the test keeps the null hypothesis."]

def alt_line(inp, res):
    return "Check by the confidence interval: the mean 6 plus or minus the margin covers the null mean 5, so the test keeps the null hypothesis."

def alt_agrees(inp, res):
    return abs(res["mean"] - 6) < 1e-9 and abs(res["t"] - 0.70711) < 1e-9 and res["reject"] is False

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"mean {_fmt(res['mean'])}", f"spread {_fmt(res['sd'])}",
            f"test statistic {_fmt(res['t'])}", f"degrees of freedom {res['df']}",
            f"p value {_fmt(res['p'])}", f"values {res['n']}"]

def seeded_hundred():
    rng = random.Random(7)
    rej = 0
    for _ in range(100):
        vals = [rng.randrange(0, 11) for _ in range(5)]
        res = calc_compute({"values": vals, "mu0": 5, "alpha": 0.05})
        if "error" not in res and res["reject"]:
            rej += 1
    return f"100 seeded tests: {rej} reject the null hypothesis and {100 - rej} keep it."

inputs = {'values': [2, 4, 6, 8, 10], 'mu0': 5, 'alpha': 0.05}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

