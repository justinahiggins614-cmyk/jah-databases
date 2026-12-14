"""Demo program for the Evolutionary Rate Calculator Database (evolutionary-rate-calculator-signature).
Run: python3 demo-evolutionary-rate-calculator-signature.py
The calculator computes from the numbers given.
"""
# evolutionary-rate-calculator-signature record 1: What An Evolutionary Rate Calculator Is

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
    subs = inp.get("substitutions")
    sites = inp.get("sites")
    t = inp.get("time")
    if not _is_whole(subs) or subs < 0 or subs > 100000:
        return {"error": "The substitutions must be a whole number from zero to one hundred thousand."}
    if not _is_whole(sites) or sites < 1 or sites > 100000:
        return {"error": "The sites must be a whole number from one to one hundred thousand."}
    if not _is_num(t) or t < 0.1 or t > 1000:
        return {"error": "The time must be a number from one tenth to one thousand."}
    subs, sites = int(subs), int(sites)
    rate = _r5(subs / (sites * t))
    return {"substitutions": subs, "sites": sites, "time": t,
            "rate": rate,
            "changes_per_site": _r5(subs / sites),
            "changes_per_time": _r5(subs / t)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('substitutions'))} substitutions across {_fmt(inp.get('sites'))} sites "
            f"over {_fmt(inp.get('time'))} million years")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The rate is {_fmt(inp.get('substitutions'))} over {_fmt(inp.get('sites'))} times "
            f"{_fmt(inp.get('time'))}, which is {_fmt(res['rate'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The rate is {_fmt(inp.get('substitutions'))} over {_fmt(inp.get('sites'))} times {_fmt(inp.get('time'))}, which is {_fmt(res['rate'])}.",
            f"The changes per site are {_fmt(inp.get('substitutions'))} over {_fmt(inp.get('sites'))}, which is {_fmt(res['changes_per_site'])}.",
            f"The changes per time are {_fmt(inp.get('substitutions'))} over {_fmt(inp.get('time'))}, which is {_fmt(res['changes_per_time'])}."]

def alt_line(inp, res):
    return (f"Work it the other way: the rate times the sites times the time is "
            f"{_fmt(res['rate'])} times {_fmt(inp.get('sites'))} times {_fmt(inp.get('time'))}, which is "
            f"{_fmt(_r5(res['rate'] * inp.get('sites') * inp.get('time')))}, the substitutions.")

def alt_agrees(inp, res):
    return _r5(res["rate"] * inp.get("sites") * inp.get("time")) == inp.get("substitutions")

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"rate {_fmt(res['rate'])}",
            f"changes per site {_fmt(res['changes_per_site'])}",
            f"changes per time {_fmt(res['changes_per_time'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        subs = rng.randrange(10, 110)
        sites = rng.randrange(100, 1000)
        t = rng.randrange(1, 10)
        if subs / (sites * t) > 0.01:
            over += 1
    return f"100 seeded rates: {over} with a rate above one hundredth and {100 - over} at or under it."

inputs = {'substitutions': 50, 'sites': 1000, 'time': 5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

