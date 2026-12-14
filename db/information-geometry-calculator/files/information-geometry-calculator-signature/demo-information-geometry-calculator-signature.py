"""Demo program for the Information Geometry Calculator Database (information-geometry-calculator-signature).
Run: python3 demo-information-geometry-calculator-signature.py
The calculator computes from the numbers given.
"""
# information-geometry-calculator-signature record 1: What An Information Geometry Calculator Is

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
    p = inp.get("p")
    q = inp.get("q")
    n = inp.get("n")
    if not _is_num(p) or p < 0.01 or p > 0.99:
        return {"error": "The first probability must be a number in its working range."}
    if not _is_num(q) or q < 0.01 or q > 0.99:
        return {"error": "The second probability must be a number in its working range."}
    if not _is_whole(n) or n < 10 or n > 10000:
        return {"error": "The samples must be a whole number in its working range."}
    kl = _r5(p * math.log(p / q) + (1 - p) * math.log((1 - p) / (1 - q)))
    fisher = _r5(1 / (p * (1 - p)))
    hellinger = _r5(math.sqrt(1 - math.sqrt(p * q) - math.sqrt((1 - p) * (1 - q))))
    samples_info = _r5(n * fisher / 100)
    return {"p": p, "q": q, "n": int(n), "kl": kl, "fisher": fisher, "hellinger": hellinger, "samples_info": samples_info}
def _inputs_phrase(inp):
    return f"a information geometry of {_fmt(inp.get('p'))} probability, {_fmt(inp.get('q'))} probability and {_fmt(inp.get('n'))} samples" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The sample information from these inputs is {_fmt(res['samples_info'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The divergence is {_fmt(inp.get('p'))} times the log of {_fmt(inp.get('p'))} over {_fmt(inp.get('q'))} plus one minus {_fmt(inp.get('p'))} times the log of one minus {_fmt(inp.get('p'))} over one minus {_fmt(inp.get('q'))}, which is {_fmt(res['kl'])}." , f"The Fisher information is one over {_fmt(inp.get('p'))} times one minus {_fmt(inp.get('p'))}, which is {_fmt(res['fisher'])}." , f"The Hellinger distance is the square root of one minus the root of {_fmt(inp.get('p'))} times {_fmt(inp.get('q'))} minus the root of one minus {_fmt(inp.get('p'))} times one minus {_fmt(inp.get('q'))}, which is {_fmt(res['hellinger'])}." ]
def alt_line(inp, res):
    return f"Check the sample information the other way: {_fmt(_r5(res['n'] * res['fisher'] / 100))} from the rounded measures, which is the sample information." 
def alt_agrees(inp, res):
    return abs(res["samples_info"] - _r5(res['n'] * res['fisher'] / 100)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"divergence {_fmt(res['kl'])}", f"Fisher information {_fmt(res['fisher'])}", f"Hellinger distance {_fmt(res['hellinger'])}", f"sample information {_fmt(res['samples_info'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        v0 = rng.randrange(1, 100) / 100
        v1 = rng.randrange(1, 100) / 100
        v2 = rng.randrange(10, 10001)
        r = calc_compute({"p": v0, "q": v1, "n": v2})
        if 'kl' in r and r['kl'] > 0.05:
            over += 1
    return f'100 seeded information geometry calculators: {over} with a divergence over five hundredths and {100 - over} at or under it.'

inputs = {'p': 0.4, 'q': 0.2, 'n': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

