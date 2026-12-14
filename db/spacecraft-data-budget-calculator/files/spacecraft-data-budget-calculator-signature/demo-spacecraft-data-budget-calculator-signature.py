"""Demo program for the Spacecraft Data Budget Calculator Database (spacecraft-data-budget-calculator-signature).
Run: python3 demo-spacecraft-data-budget-calculator-signature.py
The calculator computes from the numbers given.
"""
# spacecraft-data-budget-calculator-signature record 1: What A Spacecraft Data Budget Calculator Is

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
    # values raise honestly instead of flooring infinity.
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    r = math.floor(float(v) * 100000 + 0.5) / 100000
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
    rate_mbps = inp.get("rate_mbps")
    if not _is_whole(rate_mbps) or rate_mbps < 1 or rate_mbps > 10000:
        return {"error": "The data rate must be a whole number from one to ten thousand."}
    pass_min = inp.get("pass_min")
    if not _is_whole(pass_min) or pass_min < 1 or pass_min > 1000:
        return {"error": "The pass length must be a whole number from one to one thousand."}
    passes = inp.get("passes")
    if not _is_whole(passes) or passes < 1 or passes > 100:
        return {"error": "The passes must be a whole number from one to one hundred."}
    storage_gb = inp.get("storage_gb")
    if not _is_whole(storage_gb) or storage_gb < 1 or storage_gb > 10000:
        return {"error": "The storage must be a whole number from one to ten thousand."}
    per_pass = _r5(rate_mbps * pass_min * 60 / 8 / 1000)
    daily = _r5(per_pass * passes)
    days_to_fill = _r5(storage_gb / daily)
    utilization = _r5(daily / storage_gb * 100)
    return {"rate_mbps": int(rate_mbps), "pass_min": int(pass_min), "passes": int(passes), "storage_gb": int(storage_gb), "per_pass": per_pass, "daily": daily, "days_to_fill": days_to_fill, "utilization": utilization}
def _inputs_phrase(inp):
    return f"a spacecraft data budget calculator with data rate {_fmt(inp.get('rate_mbps'))} megabits per second, pass length {_fmt(inp.get('pass_min'))} minutes, passes {_fmt(inp.get('passes'))} passes and storage {_fmt(inp.get('storage_gb'))} gigabytes"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The data per pass is the data rate times the pass minutes times sixty over eight over one thousand, which is {_fmt(res['per_pass'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The data per pass is the data rate times the pass minutes times sixty over eight over one thousand, which is {_fmt(res['per_pass'])}.", f"The data per day is the data per pass times the passes, which is {_fmt(res['daily'])}.", f"The days to fill storage is the storage over the data per day, which is {_fmt(res['days_to_fill'])}."]
def alt_line(inp, res):
    return f"Check the data per day the other way: the data per pass times the passes, which is {_fmt(_r5(res['per_pass'] * res['passes']))}."
def alt_agrees(inp, res):
    return abs(res['daily'] - (_r5(res['per_pass'] * res['passes']))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"data per pass {_fmt(res['per_pass'])}", f"data per day {_fmt(res['daily'])}", f"days to fill storage {_fmt(res['days_to_fill'])}", f"storage use {_fmt(res['utilization'])}"]
def seeded_hundred():
    rng = random.Random(1359)
    over = 0
    for _ in range(100):
        rate_mbps = rng.randrange(1, 10001)
        pass_min = rng.randrange(1, 1001)
        passes = rng.randrange(1, 101)
        storage_gb = rng.randrange(1, 10001)
        s = calc_compute({'rate_mbps': rate_mbps, 'pass_min': pass_min, 'passes': passes, 'storage_gb': storage_gb})
        if s['per_pass'] > 5:
            over += 1
    return f'100 seeded spacecraft data budget calculators: {over} with data per pass over five and {100 - over} at or under it.'

inputs = {'rate_mbps': 100, 'pass_min': 10, 'passes': 4, 'storage_gb': 500}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

