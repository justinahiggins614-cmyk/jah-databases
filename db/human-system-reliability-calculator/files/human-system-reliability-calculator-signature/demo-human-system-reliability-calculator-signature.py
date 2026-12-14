"""Demo program for the Human System Reliability Calculator Database (human-system-reliability-calculator-signature).
Run: python3 demo-human-system-reliability-calculator-signature.py
The calculator computes from the numbers given.
"""
# human-system-reliability-calculator-signature record 1: What A Human System Reliability Calculator Is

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
    components = inp.get("components")
    if not _is_whole(components) or components < 1 or components > 10000:
        return {"error": "The components must be a whole number from one to ten thousand."}
    failures = inp.get("failures")
    if not _is_whole(failures) or failures < 0 or failures > 10000:
        return {"error": "The failures must be a whole number from zero to ten thousand."}
    hours = inp.get("hours")
    if not _is_whole(hours) or hours < 1 or hours > 100000:
        return {"error": "The hours must be a whole number from one to one hundred thousand."}
    if failures > components:
        return {"error": "The failures must not exceed the components."}
    fr = _r5(failures / hours)
    rel = _r5((components - failures) / components)
    sur = _r5(components - failures)
    fp = _r5(fr * 100)
    return {"components": int(components), "failures": int(failures), "hours": int(hours), "failure_rate": fr, "reliability": rel, "survivors": sur, "failure_pct": fp}
def _inputs_phrase(inp):
    return f"a system of {_fmt(inp.get('components'))} components with {_fmt(inp.get('failures'))} failures over {_fmt(inp.get('hours'))} hours" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The reliability is {_fmt(inp.get('components'))} minus {_fmt(inp.get('failures'))} over {_fmt(inp.get('components'))}, which is {_fmt(res['reliability'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The failure rate is {_fmt(inp.get('failures'))} over {_fmt(inp.get('hours'))}, which is {_fmt(res['failure_rate'])}." , f"The reliability is {_fmt(inp.get('components'))} minus {_fmt(inp.get('failures'))} over {_fmt(inp.get('components'))}, which is {_fmt(res['reliability'])}." , f"The survivors are {_fmt(inp.get('components'))} minus {_fmt(inp.get('failures'))}, which is {_fmt(res['survivors'])}." ]
def alt_line(inp, res):
    return f"Check the components the other way: the survivors plus the failures are {_fmt(_r5(res['survivors'] + res['failures']))}, which is the components." 
def alt_agrees(inp, res):
    return abs((res["survivors"] + res["failures"]) - res["components"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"failure rate {_fmt(res['failure_rate'])}", f"reliability {_fmt(res['reliability'])}", f"survivors {_fmt(res['survivors'])}", f"failure percent {_fmt(res['failure_pct'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        c = rng.randrange(1, 10001)
        f = rng.randrange(0, c + 1)
        if (c - f) / c < 0.95:
            over += 1
    return f'100 seeded systems: {over} with reliability under ninety-five percent and {100 - over} at or over it.'

inputs = {'components': 100, 'failures': 4, 'hours': 8760}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

