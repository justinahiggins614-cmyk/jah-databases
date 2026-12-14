"""Demo program for the Resilient Infrastructure Modeling Calculator Database (resilient-infrastructure-modeling-calculator-signature).
Run: python3 demo-resilient-infrastructure-modeling-calculator-signature.py
The calculator computes from the numbers given.
"""
# resilient-infrastructure-modeling-calculator-signature record 1: What A Resilient Infrastructure Modeling Calculator Is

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
    comp = inp.get("components")
    rate = inp.get("failure_rate")
    rep = inp.get("repair_hours")
    if not _is_whole(comp) or comp < 10 or comp > 100:
        return {"error": "The components must be a whole number from ten to one hundred."}
    if not _is_num(rate) or rate < 0.01 or rate > 0.5:
        return {"error": "The failure rate must be a number from one hundredth to one half."}
    if not _is_num(rep) or rep < 1 or rep > 168:
        return {"error": "The repair hours must be a number from one to one hundred and sixty-eight."}
    failures = _r5(comp * rate)
    downtime = _r5(failures * rep)
    uptime = _r5((8760 - downtime) / 8760 * 100)
    mtbf = _r5(8760 / failures)
    return {"components": comp, "failure_rate": rate, "repair_hours": rep,
            "expected_failures": failures, "downtime_hours": downtime,
            "uptime_pct": uptime, "mtbf_hours": mtbf}
def _inputs_phrase(inp):
    return f"a system of {_fmt(inp.get('components'))} components with a failure rate of {_fmt(inp.get('failure_rate'))} and {_fmt(inp.get('repair_hours'))} repair hours" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The expected failures are {_fmt(inp.get('components'))} times {_fmt(inp.get('failure_rate'))}, which is {_fmt(res['expected_failures'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The expected failures are {_fmt(inp.get('components'))} times {_fmt(inp.get('failure_rate'))}, which is {_fmt(res['expected_failures'])}." , f"The downtime is {_fmt(res['expected_failures'])} times {_fmt(inp.get('repair_hours'))}, which is {_fmt(res['downtime_hours'])}." , f"The uptime is the year minus {_fmt(res['downtime_hours'])} over the year times one hundred, which is {_fmt(res['uptime_pct'])}." ]
def alt_line(inp, res):
    return f"Check the downtime the other way: the mean time between failures times the expected failures is {_fmt(_r5(res['mtbf_hours'] * res['expected_failures']))}, which is the hours in a year." 
def alt_agrees(inp, res):
    return abs(res["mtbf_hours"] * res["expected_failures"] - 8760) <= 0.01
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"expected failures {_fmt(res['expected_failures'])}", f"downtime hours {_fmt(res['downtime_hours'])}", f"uptime percent {_fmt(res['uptime_pct'])}", f"mean time between failures {_fmt(res['mtbf_hours'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"components": rng.randrange(10, 101), "failure_rate": rng.randrange(1, 51) / 100, "repair_hours": rng.randrange(100, 16801) / 100}
        res = calc_compute(inp)
        if res["downtime_hours"] > 100:
            over += 1
    return f'100 seeded resilient infrastructure modeling calculators: {over} over one hundred downtime hours and {100 - over} at or under one hundred downtime hours.'

inputs = {'components': 50, 'failure_rate': 0.2, 'repair_hours': 24}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

