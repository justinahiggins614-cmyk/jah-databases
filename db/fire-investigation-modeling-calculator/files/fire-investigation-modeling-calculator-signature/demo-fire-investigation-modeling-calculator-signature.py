"""Demo program for the Fire Investigation Modeling Calculator Database (fire-investigation-modeling-calculator-signature).
Run: python3 demo-fire-investigation-modeling-calculator-signature.py
The calculator computes from the numbers given.
"""
# fire-investigation-modeling-calculator-signature record 1: What A Fire Investigation Modeling Calculator Is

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
    burn_area = inp.get("burn_area")
    if not _is_num(burn_area) or burn_area < 1 or burn_area > 100000:
        return {"error": "The burn area must be a number from one to one hundred thousand."}
    burn_hours = inp.get("burn_hours")
    if not _is_num(burn_hours) or burn_hours < 1 or burn_hours > 100:
        return {"error": "The burn hours must be a number from one to one hundred."}
    samples = inp.get("samples")
    if not _is_whole(samples) or samples < 1 or samples > 10000:
        return {"error": "The samples must be a whole number from one to ten thousand."}
    samples = int(samples)
    burn_rate = _r5(burn_area / burn_hours)
    samples_per_hour = _r5(samples / burn_hours)
    area_per_sample = _r5(burn_area / samples)
    total_sample_hours = _r5(samples * burn_hours)
    return {"burn_area": burn_area, "burn_hours": burn_hours, "samples": samples, "burn_rate": burn_rate, "samples_per_hour": samples_per_hour, "area_per_sample": area_per_sample, "total_sample_hours": total_sample_hours}
def _inputs_phrase(inp):
    return f"a fire investigation modeling calculator of {_fmt(inp.get('burn_area'))} square meters, {_fmt(inp.get('burn_hours'))} hours, and {_fmt(inp.get('samples'))} samples"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The burn rate is {_fmt(inp.get('burn_area'))} over {_fmt(inp.get('burn_hours'))}, which is {_fmt(res['burn_rate'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The burn rate is {_fmt(inp.get('burn_area'))} over {_fmt(inp.get('burn_hours'))}, which is {_fmt(res['burn_rate'])}." , f"The samples per hour are {_fmt(inp.get('samples'))} over {_fmt(inp.get('burn_hours'))}, which is {_fmt(res['samples_per_hour'])}." , f"The area per sample is {_fmt(inp.get('burn_area'))} over {_fmt(inp.get('samples'))}, which is {_fmt(res['area_per_sample'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the burn rate times the burn hours is {_fmt(_r5(res['burn_rate'] * res['burn_hours']))}, which is the burn area." 
def alt_agrees(inp, res):
    return abs(res["burn_rate"] * res["burn_hours"] - res["burn_area"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"burn rate {_fmt(res['burn_rate'])}", f"samples per hour {_fmt(res['samples_per_hour'])}", f"area per sample {_fmt(res['area_per_sample'])}", f"total sample hours {_fmt(res['total_sample_hours'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        burn_area = rng.randrange(100, 10000001) / 100
        burn_hours = rng.randrange(100, 10001) / 100
        samples = rng.randrange(1, 10001)
        res = calc_compute({"burn_area": burn_area, "burn_hours": burn_hours, "samples": samples})
        if "error" not in res and res["burn_rate"] > 100.0:
            over += 1
    return f'100 seeded fire investigation modeling calculators: {over} with burn rate over 100 and {100 - over} at or under it.'

inputs = {'burn_area': 1000, 'burn_hours': 10, 'samples': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

