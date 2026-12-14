"""Demo program for the Deterministic Test Reproducibility Calculator Database (deterministic-test-reproducibility-calculator-signature).
Run: python3 demo-deterministic-test-reproducibility-calculator-signature.py
The calculator computes from the numbers given.
"""
# deterministic-test-reproducibility-calculator-signature record 1: What A Deterministic Test Reproducibility Calculator Is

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
    _v = inp.get("identical_runs")
    if not _is_whole(_v) or _v < 0 or _v > 1000000:
        return {"error": "The identical runs must be a whole number from zero to one million."}
    identical_runs = int(_v)
    if identical_runs > total_runs:
        return {"error": "The identical runs cannot be more than the total runs."}
    differing_runs = total_runs - identical_runs
    identical_pct = _r5(_div0(identical_runs, total_runs) * 100)
    failure_pct = 100 - identical_pct
    identical_ratio = _r5(_div0(identical_runs, total_runs))
    return {"total_runs": total_runs, "identical_runs": identical_runs, "differing_runs": differing_runs, "identical_pct": identical_pct, "failure_pct": failure_pct, "identical_ratio": identical_ratio}

def _inputs_phrase(inp):
    return f"total runs {_fmt(inp.get("total_runs"))}, identical runs {_fmt(inp.get("identical_runs"))}"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    total_runs = inp.get("total_runs")
    identical_runs = inp.get("identical_runs")
    return f"The identical percent is the identical runs over the total runs, times a hundred, which is {_fmt(res['identical_pct'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    total_runs = inp.get("total_runs")
    identical_runs = inp.get("identical_runs")
    return [f"The differing runs are {_fmt(total_runs)} minus {_fmt(identical_runs)}, which is {_fmt(res['differing_runs'])}.", f"The identical percent is {_fmt(identical_runs)} over {_fmt(total_runs)} times a hundred, which is {_fmt(res['identical_pct'])}.", f"The failure percent is a hundred minus {_fmt(res['identical_pct'])}, which is {_fmt(res['failure_pct'])}."]

def alt_line(inp, res):
    total_runs = inp.get("total_runs")
    identical_runs = inp.get("identical_runs")
    differing_runs = res["differing_runs"]
    identical_pct = res["identical_pct"]
    failure_pct = res["failure_pct"]
    identical_ratio = res["identical_ratio"]
    return f"Add the identical percent and the failure percent: they give {_fmt(res['identical_pct'] + res['failure_pct'])}, a hundred in all, when the runs are not zero."

def alt_agrees(inp, res):
    total_runs = inp.get("total_runs")
    identical_runs = inp.get("identical_runs")
    differing_runs = res["differing_runs"]
    identical_pct = res["identical_pct"]
    failure_pct = res["failure_pct"]
    identical_ratio = res["identical_ratio"]
    return total_runs == 0 or abs(identical_pct + failure_pct - 100) < 0.001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"differing runs {_fmt(res['differing_runs'])}", f"identical percent {_fmt(res['identical_pct'])}", f"failure percent {_fmt(res['failure_pct'])}", f"identical ratio {_fmt(res['identical_ratio'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        total_runs = rng.randrange(0, 1000001)
        identical_runs = rng.randrange(0, 1000001)
        if identical_runs > total_runs: identical_runs = total_runs
        _r = calc_compute({"total_runs": total_runs, "identical_runs": identical_runs})
        if "error" in _r:
            continue
        if _r["identical_pct"] > 90:
            over += 1
    return f"100 seeded deterministic test reproducibility calculators: {over} with more than ninety and {100 - over} at or under it."

inputs = {'total_runs': 40, 'identical_runs': 40}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

