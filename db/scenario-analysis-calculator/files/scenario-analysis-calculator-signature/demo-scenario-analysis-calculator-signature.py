"""Demo program for the Scenario Analysis Calculator Database (scenario-analysis-calculator-signature).
Run: python3 demo-scenario-analysis-calculator-signature.py
The calculator computes from the numbers given.
"""
# scenario-analysis-calculator-signature record 1: What A Scenario Analysis Calculator Is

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
    _v = inp.get("base_value")
    if not _is_num(_v) or _v < 0 or _v > 1000000:
        return {"error": "The base value must be a number from zero to one million."}
    base_value = _v
    _v = inp.get("upside_pct")
    if not _is_num(_v) or _v < 0 or _v > 1000:
        return {"error": "The upside percent must be a number from zero to one thousand."}
    upside_pct = _v
    _v = inp.get("downside_pct")
    if not _is_num(_v) or _v < 0 or _v > 100:
        return {"error": "The downside percent must be a number from zero to one hundred."}
    downside_pct = _v
    _v = inp.get("upside_probability")
    if not _is_num(_v) or _v < 0 or _v > 100:
        return {"error": "The upside probability must be a number from zero to one hundred."}
    upside_probability = _v
    upside_value = _r5(base_value * (1 + upside_pct / 100))
    downside_value = _r5(base_value * (1 - downside_pct / 100))
    expected_value = _r5(upside_probability / 100 * upside_value + (1 - upside_probability / 100) * downside_value)
    scenario_range = _r5(upside_value - downside_value)
    return {"base_value": base_value, "upside_pct": upside_pct, "downside_pct": downside_pct, "upside_probability": upside_probability, "upside_value": upside_value, "downside_value": downside_value, "expected_value": expected_value, "scenario_range": scenario_range}

def _inputs_phrase(inp):
    return f"base value {_fmt(inp.get("base_value"))}, upside percent {_fmt(inp.get("upside_pct"))}, downside percent {_fmt(inp.get("downside_pct"))}, upside probability {_fmt(inp.get("upside_probability"))}"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    base_value = inp.get("base_value")
    upside_pct = inp.get("upside_pct")
    downside_pct = inp.get("downside_pct")
    upside_probability = inp.get("upside_probability")
    return f"The expected value is the upside value times its probability plus the downside value times the rest, which is {_fmt(res['expected_value'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    base_value = inp.get("base_value")
    upside_pct = inp.get("upside_pct")
    downside_pct = inp.get("downside_pct")
    upside_probability = inp.get("upside_probability")
    return [f"The upside value is {_fmt(base_value)} times one plus {_fmt(upside_pct)} over a hundred, which is {_fmt(res['upside_value'])}.", f"The downside value is {_fmt(base_value)} times one minus {_fmt(downside_pct)} over a hundred, which is {_fmt(res['downside_value'])}.", f"The scenario range is {_fmt(res['upside_value'])} minus {_fmt(res['downside_value'])}, which is {_fmt(res['scenario_range'])}."]

def alt_line(inp, res):
    base_value = inp.get("base_value")
    upside_pct = inp.get("upside_pct")
    downside_pct = inp.get("downside_pct")
    upside_probability = inp.get("upside_probability")
    upside_value = res["upside_value"]
    downside_value = res["downside_value"]
    expected_value = res["expected_value"]
    scenario_range = res["scenario_range"]
    return f"Add the downside value to the scenario range: it gives {_fmt(res['downside_value'] + res['scenario_range'])}, the upside value."

def alt_agrees(inp, res):
    base_value = inp.get("base_value")
    upside_pct = inp.get("upside_pct")
    downside_pct = inp.get("downside_pct")
    upside_probability = inp.get("upside_probability")
    upside_value = res["upside_value"]
    downside_value = res["downside_value"]
    expected_value = res["expected_value"]
    scenario_range = res["scenario_range"]
    return abs(downside_value + scenario_range - upside_value) < 0.001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"upside value {_fmt(res['upside_value'])}", f"downside value {_fmt(res['downside_value'])}", f"expected value {_fmt(res['expected_value'])}", f"scenario range {_fmt(res['scenario_range'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        base_value = rng.randrange(0, 100000001) / 100.0
        upside_pct = rng.randrange(0, 100001) / 100.0
        downside_pct = rng.randrange(0, 10001) / 100.0
        upside_probability = rng.randrange(0, 10001) / 100.0
        _r = calc_compute({"base_value": base_value, "upside_pct": upside_pct, "downside_pct": downside_pct, "upside_probability": upside_probability})
        if "error" in _r:
            continue
        if _r["expected_value"] > 1000:
            over += 1
    return f"100 seeded scenario analysis calculators: {over} with more than a thousand and {100 - over} at or under it."

inputs = {'base_value': 1000, 'upside_pct': 20, 'downside_pct': 10, 'upside_probability': 50}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

