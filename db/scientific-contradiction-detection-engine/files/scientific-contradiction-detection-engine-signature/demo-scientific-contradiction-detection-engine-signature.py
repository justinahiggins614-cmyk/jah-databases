"""Demo program for the Scientific Contradiction Detection Engine Database (scientific-contradiction-detection-engine-signature).
Run: python3 demo-scientific-contradiction-detection-engine-signature.py
The calculator computes from the numbers given.
"""
# scientific-contradiction-detection-engine-signature record 1: What A Scientific Contradiction Detection Engine Is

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
    clm = inp.get("claims")
    chk = inp.get("checks")
    con = inp.get("conflicts")
    if not _is_whole(clm) or clm < 10 or clm > 1000:
        return {"error": "The claims must be a whole number from ten to one thousand."}
    if not _is_whole(chk) or chk < 100 or chk > 10000:
        return {"error": "The checks must be a whole number from one hundred to ten thousand."}
    if not _is_whole(con) or con < 0 or con > 100:
        return {"error": "The conflicts must be a whole number from zero to one hundred."}
    per_claim = _r5(chk / clm)
    rate = _r5(con / clm * 100)
    agree = clm - con
    per_conflict = _r5(con / clm)
    return {"claims": clm, "checks": chk, "conflicts": con,
            "checks_per_claim": per_claim, "conflict_rate_pct": rate,
            "agreement": agree, "conflicts_per_claim": per_conflict}
def _inputs_phrase(inp):
    return f"a set of {_fmt(inp.get('claims'))} claims with {_fmt(inp.get('checks'))} checks and {_fmt(inp.get('conflicts'))} conflicts" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The checks per claim are {_fmt(inp.get('checks'))} over {_fmt(inp.get('claims'))}, which is {_fmt(res['checks_per_claim'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The checks per claim are {_fmt(inp.get('checks'))} over {_fmt(inp.get('claims'))}, which is {_fmt(res['checks_per_claim'])}." , f"The conflict rate is {_fmt(inp.get('conflicts'))} over {_fmt(inp.get('claims'))} times one hundred, which is {_fmt(res['conflict_rate_pct'])}." , f"The agreement is {_fmt(inp.get('claims'))} minus {_fmt(inp.get('conflicts'))}, which is {_fmt(res['agreement'])}." ]
def alt_line(inp, res):
    return f"Check the checks the other way: the checks per claim times the claims are {_fmt(_r5(res['checks_per_claim'] * res['claims']))}, which is the checks." 
def alt_agrees(inp, res):
    return abs(res["checks"] - res["checks_per_claim"] * res["claims"]) <= 5
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"checks per claim {_fmt(res['checks_per_claim'])}", f"conflict rate {_fmt(res['conflict_rate_pct'])}", f"agreement {_fmt(res['agreement'])}", f"conflicts per claim {_fmt(res['conflicts_per_claim'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"claims": rng.randrange(10, 1001), "checks": rng.randrange(100, 10001), "conflicts": rng.randrange(0, 101)}
        res = calc_compute(inp)
        if res["agreement"] > 100:
            over += 1
    return f'100 seeded scientific contradiction detection engines: {over} over one hundred claims in agreement in total and {100 - over} at or under one hundred claims in agreement in total.'

inputs = {'claims': 100, 'checks': 1000, 'conflicts': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

