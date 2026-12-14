"""Demo program for the Statistical Evidence Calculator Database (statistical-evidence-calculator-signature).
Run: python3 demo-statistical-evidence-calculator-signature.py
The calculator computes from the numbers given.
"""
# statistical-evidence-calculator-signature record 1: What A Statistical Evidence Calculator Is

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
    _v = inp.get("observed")
    if not _is_whole(_v) or _v < 0 or _v > 1000000:
        return {"error": "The observed count must be a whole number from zero to one million."}
    observed = int(_v)
    _v = inp.get("expected")
    if not _is_num(_v) or _v < 0 or _v > 1000000:
        return {"error": "The expected count must be a number from zero to one million."}
    expected = _v
    _v = inp.get("sample_size")
    if not _is_whole(_v) or _v < 0 or _v > 1000000:
        return {"error": "The sample size must be a whole number from zero to one million."}
    sample_size = int(_v)
    if expected == 0:
        return {"error": "The expected count cannot be zero."}
    deviation = observed - expected
    chi_square = _r5(_div0(math.pow(deviation, 2), expected))
    deviation_pct = _r5(_div0(deviation, expected) * 100)
    standardized = _r5(_div0(deviation, math.sqrt(expected)))
    return {"observed": observed, "expected": expected, "sample_size": sample_size, "deviation": deviation, "chi_square": chi_square, "deviation_pct": deviation_pct, "standardized": standardized}

def _inputs_phrase(inp):
    return f"observed count {_fmt(inp.get("observed"))}, expected count {_fmt(inp.get("expected"))}, sample size {_fmt(inp.get("sample_size"))}"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    observed = inp.get("observed")
    expected = inp.get("expected")
    sample_size = inp.get("sample_size")
    return f"The chi square component is the deviation squared over the expected count, which is {_fmt(res['chi_square'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    observed = inp.get("observed")
    expected = inp.get("expected")
    sample_size = inp.get("sample_size")
    return [f"The deviation is {_fmt(observed)} minus {_fmt(expected)}, which is {_fmt(res['deviation'])}.", f"The chi square component is {_fmt(res['deviation'])} squared over {_fmt(expected)}, which is {_fmt(res['chi_square'])}.", f"The deviation percent is {_fmt(res['deviation'])} over {_fmt(expected)} times a hundred, which is {_fmt(res['deviation_pct'])}."]

def alt_line(inp, res):
    observed = inp.get("observed")
    expected = inp.get("expected")
    sample_size = inp.get("sample_size")
    deviation = res["deviation"]
    chi_square = res["chi_square"]
    deviation_pct = res["deviation_pct"]
    standardized = res["standardized"]
    return f"Square the standardized deviation: it gives {_fmt(res['standardized'] * res['standardized'])}, the chi square component, to the nearest rounding."

def alt_agrees(inp, res):
    observed = inp.get("observed")
    expected = inp.get("expected")
    sample_size = inp.get("sample_size")
    deviation = res["deviation"]
    chi_square = res["chi_square"]
    deviation_pct = res["deviation_pct"]
    standardized = res["standardized"]
    return expected == 0 or abs(standardized * standardized - chi_square) < 0.001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"deviation {_fmt(res['deviation'])}", f"chi square component {_fmt(res['chi_square'])}", f"deviation percent {_fmt(res['deviation_pct'])}", f"standardized deviation {_fmt(res['standardized'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        observed = rng.randrange(0, 1000001)
        expected = rng.randrange(0, 100000001) / 100.0
        sample_size = rng.randrange(0, 1000001)
        _r = calc_compute({"observed": observed, "expected": expected, "sample_size": sample_size})
        if "error" in _r:
            continue
        if _r["chi_square"] > 5:
            over += 1
    return f"100 seeded statistical evidence calculators: {over} with more than five and {100 - over} at or under it."

inputs = {'observed': 60, 'expected': 50, 'sample_size': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

