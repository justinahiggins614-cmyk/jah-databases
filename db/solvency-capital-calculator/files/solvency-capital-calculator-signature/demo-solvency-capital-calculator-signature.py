"""Demo program for the Solvency Capital Calculator Database (solvency-capital-calculator-signature).
Run: python3 demo-solvency-capital-calculator-signature.py
The calculator computes from the numbers given.
"""
# solvency-capital-calculator-signature record 1: What A Solvency Capital Calculator Is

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
    own_funds = inp.get("own_funds")
    if not _is_num(own_funds) or own_funds < 1 or own_funds > 1000000000:
        return {"error": "The own funds must be a number from one to one billion."}
    scr = inp.get("scr")
    if not _is_num(scr) or scr < 1 or scr > 1000000000:
        return {"error": "The solvency capital requirement must be a number from one to one billion."}
    mcr = inp.get("mcr")
    if not _is_num(mcr) or mcr < 1 or mcr > 1000000000:
        return {"error": "The minimum capital requirement must be a number from one to one billion."}
    solvency_ratio = _r5(own_funds / scr * 100)
    surplus = _r5(own_funds - scr)
    mcr_ratio = _r5(own_funds / mcr * 100)
    buffer_pct = _r5(solvency_ratio - 100)
    return {"own_funds": own_funds, "scr": scr, "mcr": mcr, "solvency_ratio": solvency_ratio, "surplus": surplus, "mcr_ratio": mcr_ratio, "buffer_pct": buffer_pct}
def _inputs_phrase(inp):
    return f"an insurer with own funds of {_fmt(inp.get('own_funds'))}, a solvency capital requirement of {_fmt(inp.get('scr'))} and a minimum capital requirement of {_fmt(inp.get('mcr'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The solvency ratio is {_fmt(inp.get('own_funds'))} over {_fmt(inp.get('scr'))} times one hundred, which is {_fmt(res['solvency_ratio'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The solvency ratio is {_fmt(inp.get('own_funds'))} over {_fmt(inp.get('scr'))} times one hundred, which is {_fmt(res['solvency_ratio'])}." , f"The surplus is {_fmt(inp.get('own_funds'))} minus {_fmt(inp.get('scr'))}, which is {_fmt(res['surplus'])}." , f"The minimum capital ratio is {_fmt(inp.get('own_funds'))} over {_fmt(inp.get('mcr'))} times one hundred, which is {_fmt(res['mcr_ratio'])}." ]
def alt_line(inp, res):
    return f"Check the solvency ratio the other way: one hundred plus the buffer is {_fmt(_r5(100 + res['buffer_pct']))}, which is the solvency ratio." 
def alt_agrees(inp, res):
    return abs(res["solvency_ratio"] - _r5(100 + res["buffer_pct"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"solvency ratio {_fmt(res['solvency_ratio'])}", f"surplus {_fmt(res['surplus'])}", f"minimum capital ratio {_fmt(res['mcr_ratio'])}", f"buffer {_fmt(res['buffer_pct'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp2 = {'own_funds': 10000000, 'scr': 8000000, 'mcr': 3000000}
        inp2['own_funds'] = rng.randrange(100, 100000000000 + 1) / 100
        r = calc_compute(inp2)
        if "error" not in r and r['solvency_ratio'] > 125.0:
            over += 1
    return f'100 seeded solvency capital calculators: {over} above the textbook solvency ratio and {100 - over} at or under it.'

inputs = {'own_funds': 10000000, 'scr': 8000000, 'mcr': 3000000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

