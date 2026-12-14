"""Demo program for the Neurological Signal Calculator Database (neurological-signal-calculator-signature).
Run: python3 demo-neurological-signal-calculator-signature.py
The calculator computes from the numbers given.
"""
# neurological-signal-calculator-signature record 1: What A Neurological Signal Calculator Is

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
    # JS Math.round semantics (round half up, toward +infinity on a tie) so
    # Python and the Node generators agree exactly; Python round() is
    # banker's rounding and diverges on exact .5 boundaries. Non-finite
    # values raise honestly instead of flooring infinity. The fractional
    # comparison below matches Math.round at every magnitude; the old
    # floor(v*1e5+0.5) diverged once v*1e5 reached 2**52, where doubles are
    # integral and +0.5 rounds to nearest-even (FMFG equation probe).
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    y = float(v) * 100000
    f = math.floor(y)
    r = (f + 1) / 100000 if y - f >= 0.5 else f / 100000
    return 0.0 if r == 0 else r

def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

def _is_whole(v):
    if isinstance(v, bool):
        return False
    if isinstance(v, int):
        return True
    if isinstance(v, float):
        return math.isfinite(v) and v == int(v)
    return False

def _is_str(v):
    return isinstance(v, str)

def _norm_text(v):
    return " ".join(str(v).strip().lower().split())

def _comb(n, k):
    if k < 0 or k > n:
        return 0
    return math.comb(n, k)

def _div_round(num, den):
    # Round num/den to the nearest integer, halves away from zero.
    q, r = divmod(abs(num), abs(den))
    if 2 * r >= abs(den):
        q += 1
    return q if (num >= 0) == (den >= 0) else -q

def calc_compute(inp):
    a = inp.get("alpha")
    b = inp.get("beta")
    t = inp.get("theta")
    d = inp.get("delta")
    for k, val in (("alpha power", a), ("beta power", b), ("theta power", t), ("delta power", d)):
        if not _is_num(val) or val < 0 or val > 1000:
            return {"error": "The " + k + " must be a number from 0 to 1000."}
    total = _r5(a + b + t + d)
    apct = _r5(a / total * 100) if total > 0 else 0
    tbr = _r5(t / b) if b > 0 else 0
    bar = _r5(b / a) if a > 0 else 0
    return {"alpha": a, "beta": b, "theta": t, "delta": d,
            "total_power": total, "alpha_pct": apct, "theta_beta_ratio": tbr, "beta_alpha_ratio": bar}
def _inputs_phrase(inp):
    return f"alpha {_fmt(inp.get('alpha'))}, beta {_fmt(inp.get('beta'))}, theta {_fmt(inp.get('theta'))}, and delta {_fmt(inp.get('delta'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The whole power is the four bands added, which is {_fmt(res['total_power'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The whole power is the four bands added, which is {_fmt(res['total_power'])}." , f"The alpha share is the alpha over the whole times one hundred, which is {_fmt(res['alpha_pct'])}." , f"The slow over fast ratio is the theta over the beta, which is {_fmt(res['theta_beta_ratio'])}." ]
def alt_line(inp, res):
    return f"Check the fast over waking ratio the other way: the beta over the alpha is {_fmt(res['beta_alpha_ratio'])}." 
def alt_agrees(inp, res):
    return abs((_r5(res["beta"] / res["alpha"]) if res["alpha"] > 0 else 0) - res["beta_alpha_ratio"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"whole power {_fmt(res['total_power'])}", f"alpha share {_fmt(res['alpha_pct'])}", f"slow over fast {_fmt(res['theta_beta_ratio'])}", f"fast over waking {_fmt(res['beta_alpha_ratio'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(0, 100001) / 100
        b = rng.randrange(0, 100001) / 100
        t = rng.randrange(0, 100001) / 100
        d = rng.randrange(0, 100001) / 100
        total = a + b + t + d
        if total > 0 and a / total * 100 > 25:
            over += 1
    return f'100 seeded signals: {over} carry more than a quarter of their power in alpha and {100 - over} carry a quarter or less.'

inputs = {'alpha': 20, 'beta': 10, 'theta': 15, 'delta': 25}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

