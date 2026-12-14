"""Demo program for the Lab Data Calculator Database (lab-data-calculator-signature).
Run: python3 demo-lab-data-calculator-signature.py
The calculator computes from the numbers given.
"""
# lab-data-calculator-signature record 1: What A Lab Data Calculator Is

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
    total = inp.get("total")
    count = inp.get("count")
    minimum = inp.get("minimum")
    maximum = inp.get("maximum")
    if not _is_num(total) or total < 0 or total > 1000000:
        return {"error": "The total must be a number from 0 to 1000000."}
    if not _is_whole(count) or count < 1 or count > 1000000:
        return {"error": "The count must be a whole number from 1 to 1000000."}
    if not _is_num(minimum) or minimum < 0 or minimum > 1000000:
        return {"error": "The minimum must be a number from 0 to 1000000."}
    if not _is_num(maximum) or maximum < 0 or maximum > 1000000:
        return {"error": "The maximum must be a number from 0 to 1000000."}
    mean = _r5(total / count)
    data_range = _r5(maximum - minimum)
    midrange = _r5((maximum + minimum) / 2)
    return {"total": total, "count": count, "minimum": minimum, "maximum": maximum, "mean": mean, "data_range": data_range, "midrange": midrange}
def _inputs_phrase(inp):
    return f"a lab data calculator with total {_fmt(inp.get('total'))}, count {_fmt(inp.get('count'))}, minimum {_fmt(inp.get('minimum'))} and maximum {_fmt(inp.get('maximum'))}"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The mean is {_fmt(res['mean'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The mean is {_fmt(res['mean'])}.", f"The range is {_fmt(res['data_range'])}.", f"The midrange is {_fmt(res['midrange'])}."]
def alt_line(inp, res):
    return f"Check the mean the other way: the mean times the count is {_fmt(_r5(res['mean'] * res['count']))}, which is the total."
def alt_agrees(inp, res):
    return abs(res["mean"] * res["count"] - res["total"]) <= 0.01 * max(1.0, abs(res["total"]))
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"mean {_fmt(res['mean'])}", f"range {_fmt(res['data_range'])}", f"midrange {_fmt(res['midrange'])}", f"total {_fmt(res['total'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {}
        inp['total'] = rng.randrange(0, 100000000 + 1) / 100
        inp['count'] = rng.randrange(1, 1000000 + 1)
        inp['minimum'] = rng.randrange(0, 100000000 + 1) / 100
        inp['maximum'] = inp['minimum'] + rng.randrange(0, 50)
        res = calc_compute(inp)
        if "error" not in res and res['mean'] > 10:
            over += 1
    return f'100 seeded lab data calculators: {over} with mean over 10 and {100 - over} at or under it.'

inputs = {'total': 60, 'count': 6, 'minimum': 6, 'maximum': 14}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

