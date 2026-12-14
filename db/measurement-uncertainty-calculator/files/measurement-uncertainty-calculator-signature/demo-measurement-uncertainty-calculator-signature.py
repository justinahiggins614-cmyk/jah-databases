"""Demo program for the Measurement Uncertainty Calculator Database (measurement-uncertainty-calculator-signature).
Run: python3 demo-measurement-uncertainty-calculator-signature.py
The calculator computes from the numbers given.
"""
# measurement-uncertainty-calculator-signature record 1: What A Measurement Uncertainty Calculator Is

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
    _v = inp.get("value")
    if not _is_num(_v) or _v < -1000000 or _v > 1000000:
        return {"error": "The measured value must be a number from minus one million to one million."}
    value = _v
    _v = inp.get("uncertainty")
    if not _is_num(_v) or _v < 0 or _v > 1000000:
        return {"error": "The absolute uncertainty must be a number from zero to one million."}
    uncertainty = _v
    _v = inp.get("coverage_factor")
    if not _is_num(_v) or _v < 0 or _v > 10:
        return {"error": "The coverage factor must be a number from zero to ten."}
    coverage_factor = _v
    relative_uncertainty = _r5(_div0(uncertainty, value) * 100)
    expanded_uncertainty = _r5(uncertainty * coverage_factor)
    lower_bound = _r5(value - expanded_uncertainty)
    upper_bound = _r5(value + expanded_uncertainty)
    return {"value": value, "uncertainty": uncertainty, "coverage_factor": coverage_factor, "relative_uncertainty": relative_uncertainty, "expanded_uncertainty": expanded_uncertainty, "lower_bound": lower_bound, "upper_bound": upper_bound}

def _inputs_phrase(inp):
    return f"measured value {_fmt(inp.get("value"))}, absolute uncertainty {_fmt(inp.get("uncertainty"))}, coverage factor {_fmt(inp.get("coverage_factor"))}"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    value = inp.get("value")
    uncertainty = inp.get("uncertainty")
    coverage_factor = inp.get("coverage_factor")
    return f"The expanded uncertainty is the absolute uncertainty times the coverage factor, which is {_fmt(res['expanded_uncertainty'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    value = inp.get("value")
    uncertainty = inp.get("uncertainty")
    coverage_factor = inp.get("coverage_factor")
    return [f"The relative uncertainty is {_fmt(uncertainty)} over {_fmt(value)} times a hundred, which is {_fmt(res['relative_uncertainty'])}.", f"The expanded uncertainty is {_fmt(uncertainty)} times {_fmt(coverage_factor)}, which is {_fmt(res['expanded_uncertainty'])}.", f"The lower bound is {_fmt(value)} minus {_fmt(res['expanded_uncertainty'])}, which is {_fmt(res['lower_bound'])}."]

def alt_line(inp, res):
    value = inp.get("value")
    uncertainty = inp.get("uncertainty")
    coverage_factor = inp.get("coverage_factor")
    relative_uncertainty = res["relative_uncertainty"]
    expanded_uncertainty = res["expanded_uncertainty"]
    lower_bound = res["lower_bound"]
    upper_bound = res["upper_bound"]
    return f"Add the lower bound and the expanded uncertainty: it gives {_fmt(res['lower_bound'] + res['expanded_uncertainty'])}, the measured value, to the nearest rounding."

def alt_agrees(inp, res):
    value = inp.get("value")
    uncertainty = inp.get("uncertainty")
    coverage_factor = inp.get("coverage_factor")
    relative_uncertainty = res["relative_uncertainty"]
    expanded_uncertainty = res["expanded_uncertainty"]
    lower_bound = res["lower_bound"]
    upper_bound = res["upper_bound"]
    return abs(lower_bound + expanded_uncertainty - value) < 0.001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"relative uncertainty {_fmt(res['relative_uncertainty'])}", f"expanded uncertainty {_fmt(res['expanded_uncertainty'])}", f"lower bound {_fmt(res['lower_bound'])}", f"upper bound {_fmt(res['upper_bound'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        value = rng.randrange(-100000000, 100000001) / 100.0
        uncertainty = rng.randrange(0, 100000001) / 100.0
        coverage_factor = rng.randrange(0, 1001) / 100.0
        _r = calc_compute({"value": value, "uncertainty": uncertainty, "coverage_factor": coverage_factor})
        if "error" in _r:
            continue
        if _r["expanded_uncertainty"] > 5:
            over += 1
    return f"100 seeded measurement uncertainty calculators: {over} with more than five and {100 - over} at or under it."

inputs = {'value': 100, 'uncertainty': 2, 'coverage_factor': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

