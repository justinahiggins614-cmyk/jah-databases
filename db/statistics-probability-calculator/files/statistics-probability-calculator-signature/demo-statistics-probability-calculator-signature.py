"""Demo program for the Statistics Probability Calculator Database (statistics-probability-calculator-signature).
Run: python3 demo-statistics-probability-calculator-signature.py
The calculator computes from the numbers given.
"""
# statistics-probability-calculator-signature record 1: What A Statistics Probability Calculator Is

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
    tri = inp.get("trials")
    suc = inp.get("successes")
    sam = inp.get("samples")
    if not _is_whole(tri) or tri < 10 or tri > 1000:
        return {"error": "The trials must be a whole number from ten to one thousand."}
    if not _is_whole(suc) or suc < 0 or suc > 10:
        return {"error": "The successes must be a whole number from zero to ten."}
    if not _is_whole(sam) or sam < 1 or sam > 100:
        return {"error": "The samples must be a whole number from one to one hundred."}
    p = suc / tri
    rate = _r5(p * 100)
    expected = _r5(sam * p)
    variance = _r5(sam * p * (1 - p))
    std = _r5(math.sqrt(variance))
    return {"trials": tri, "successes": suc, "samples": sam,
            "rate_pct": rate, "expected": expected,
            "variance": variance, "std_dev": std}
def _inputs_phrase(inp):
    return f"a trial of {_fmt(inp.get('trials'))} trials with {_fmt(inp.get('successes'))} successes over {_fmt(inp.get('samples'))} samples" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The rate is {_fmt(inp.get('successes'))} over {_fmt(inp.get('trials'))} times one hundred, which is {_fmt(res['rate_pct'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The rate is {_fmt(inp.get('successes'))} over {_fmt(inp.get('trials'))} times one hundred, which is {_fmt(res['rate_pct'])}." , f"The expected is {_fmt(inp.get('samples'))} times {_fmt(inp.get('successes'))} over {_fmt(inp.get('trials'))}, which is {_fmt(res['expected'])}." , f"The variance is {_fmt(inp.get('samples'))} times the rate times one minus the rate, which is {_fmt(res['variance'])}." ]
def alt_line(inp, res):
    return f"Check the rate the other way: the expected over the samples is {_fmt(_r5(res['expected'] / res['samples']))}, which is the successes over the trials." 
def alt_agrees(inp, res):
    return abs(res["successes"] / res["trials"] - res["expected"] / res["samples"]) <= 0.01
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"rate {_fmt(res['rate_pct'])}", f"expected {_fmt(res['expected'])}", f"variance {_fmt(res['variance'])}", f"standard deviation {_fmt(res['std_dev'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"trials": rng.randrange(10, 1001), "successes": rng.randrange(0, 11), "samples": rng.randrange(1, 101)}
        res = calc_compute(inp)
        if res["expected"] > 1:
            over += 1
    return f'100 seeded statistics probability calculators: {over} over one expected success and {100 - over} at or under one expected success.'

inputs = {'trials': 100, 'successes': 4, 'samples': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

