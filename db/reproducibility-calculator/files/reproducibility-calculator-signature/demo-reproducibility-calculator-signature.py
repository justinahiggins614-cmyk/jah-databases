"""Demo program for the Reproducibility Calculator Database (reproducibility-calculator-signature).
Run: python3 demo-reproducibility-calculator-signature.py
The calculator computes from the numbers given.
"""
# reproducibility-calculator-signature record 1: What A Reproducibility Calculator Is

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

def _div0(a, b):
    return 0.0 if b == 0 else a / b

def calc_compute(inp):
    _v = inp.get("total_runs")
    if not _is_whole(_v) or _v < 0 or _v > 1000000:
        return {"error": "The total runs must be a whole number from zero to one million."}
    total_runs = int(_v)
    _v = inp.get("matching")
    if not _is_whole(_v) or _v < 0 or _v > 1000000:
        return {"error": "The matching runs must be a whole number from zero to one million."}
    matching = int(_v)
    if matching > total_runs:
        return {"error": "The matching runs cannot be more than the total runs."}
    differing = total_runs - matching
    reproducibility_rate = _r5(_div0(matching, total_runs) * 100)
    failure_rate = 100 - reproducibility_rate
    match_ratio = _r5(_div0(matching, total_runs))
    return {"total_runs": total_runs, "matching": matching, "differing": differing, "reproducibility_rate": reproducibility_rate, "failure_rate": failure_rate, "match_ratio": match_ratio}

def _inputs_phrase(inp):
    return f"total runs {_fmt(inp.get("total_runs"))}, matching runs {_fmt(inp.get("matching"))}"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    total_runs = inp.get("total_runs")
    matching = inp.get("matching")
    return f"The reproducibility rate is the matching runs over the total runs, times a hundred, which is {_fmt(res['reproducibility_rate'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    total_runs = inp.get("total_runs")
    matching = inp.get("matching")
    return [f"The differing runs are {_fmt(total_runs)} minus {_fmt(matching)}, which is {_fmt(res['differing'])}.", f"The reproducibility rate is {_fmt(matching)} over {_fmt(total_runs)} times a hundred, which is {_fmt(res['reproducibility_rate'])}.", f"The failure rate is a hundred minus {_fmt(res['reproducibility_rate'])}, which is {_fmt(res['failure_rate'])}."]

def alt_line(inp, res):
    total_runs = inp.get("total_runs")
    matching = inp.get("matching")
    differing = res["differing"]
    reproducibility_rate = res["reproducibility_rate"]
    failure_rate = res["failure_rate"]
    match_ratio = res["match_ratio"]
    return f"Add the reproducibility rate and the failure rate: they give {_fmt(res['reproducibility_rate'] + res['failure_rate'])}, a hundred in all, when the runs are not zero."

def alt_agrees(inp, res):
    total_runs = inp.get("total_runs")
    matching = inp.get("matching")
    differing = res["differing"]
    reproducibility_rate = res["reproducibility_rate"]
    failure_rate = res["failure_rate"]
    match_ratio = res["match_ratio"]
    return total_runs == 0 or abs(reproducibility_rate + failure_rate - 100) < 0.001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"differing runs {_fmt(res['differing'])}", f"reproducibility rate {_fmt(res['reproducibility_rate'])}", f"failure rate {_fmt(res['failure_rate'])}", f"match ratio {_fmt(res['match_ratio'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        total_runs = rng.randrange(0, 1000001)
        matching = rng.randrange(0, 1000001)
        if matching > total_runs: matching = total_runs
        _r = calc_compute({"total_runs": total_runs, "matching": matching})
        if "error" in _r:
            continue
        if _r["reproducibility_rate"] > 90:
            over += 1
    return f"100 seeded reproducibility calculators: {over} with more than ninety and {100 - over} at or under it."

inputs = {'total_runs': 50, 'matching': 48}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

