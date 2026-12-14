"""Demo program for the Software Reliability Calculator Database (software-reliability-calculator-signature).
Run: python3 demo-software-reliability-calculator-signature.py
The calculator computes from the numbers given.
"""
# software-reliability-calculator-signature record 1: What A Software Reliability Calculator Is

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
    operating_hours = inp.get("operating_hours")
    failures = inp.get("failures")
    repair_hours = inp.get("repair_hours")
    if not _is_num(operating_hours) or operating_hours < 0.01 or operating_hours > 1000000:
        return {"error": "The operating hours must be a number greater than zero and no more than one million."}
    if not _is_whole(failures) or failures < 1 or failures > 100000:
        return {"error": "The failures must be a whole number from one to one hundred thousand."}
    if not _is_num(repair_hours) or repair_hours < 0 or repair_hours > 100000:
        return {"error": "The repair hours must be a number from zero to one hundred thousand."}
    mtbf_hours = _r5(operating_hours / failures)
    availability_pct = _r5(mtbf_hours / (mtbf_hours + repair_hours) * 100)
    failure_rate = _r5(failures / operating_hours)
    total_downtime = _r5(failures * repair_hours)
    return {"operating_hours": operating_hours, "failures": int(failures), "repair_hours": repair_hours, "mtbf_hours": mtbf_hours, "availability_pct": availability_pct, "failure_rate": failure_rate, "total_downtime": total_downtime}
def _inputs_phrase(inp):
    return f"a program run for {_fmt(inp.get('operating_hours'))} hours with {_fmt(inp.get('failures'))} failures and {_fmt(inp.get('repair_hours'))} repair hours each" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The mean time between failures is {_fmt(inp.get('operating_hours'))} over {_fmt(inp.get('failures'))}, which is {_fmt(res['mtbf_hours'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The mean time between failures is the operating hours over the failures, which is {_fmt(res['mtbf_hours'])}." , f"The availability is the mean time between failures over the mean time plus the repair hours, times one hundred, which is {_fmt(res['availability_pct'])}." , f"The failure rate is the failures over the operating hours, which is {_fmt(res['failure_rate'])}." ]
def alt_line(inp, res):
    return f"Check the availability the other way: the mean time between failures over the mean time plus the repair hours, times one hundred, is {_fmt(_r5(res['mtbf_hours'] / (res['mtbf_hours'] + res['repair_hours']) * 100))}, which is the availability." 
def alt_agrees(inp, res):
    return abs(_r5(res["mtbf_hours"] / (res["mtbf_hours"] + res["repair_hours"]) * 100) - res["availability_pct"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"mean time between failures {_fmt(res['mtbf_hours'])}", f"availability {_fmt(res['availability_pct'])}", f"failure rate {_fmt(res['failure_rate'])}", f"total downtime {_fmt(res['total_downtime'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {
        "operating_hours": rng.randrange(1, 100000001) / 100.0,
        "failures": rng.randrange(1, 100001),
        "repair_hours": rng.randrange(0, 10000001) / 100.0,
        }
        res = calc_compute(inp)
        if "error" not in res and res["mtbf_hours"] > 1000:
            over += 1
    return f'100 seeded software reliability calculators: {over} with a mean time between failures over one thousand hours and {100 - over} at or under it.'

inputs = {'operating_hours': 10000, 'failures': 4, 'repair_hours': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

