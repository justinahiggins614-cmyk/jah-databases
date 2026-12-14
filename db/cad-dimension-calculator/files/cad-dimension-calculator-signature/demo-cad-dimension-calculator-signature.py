"""Demo program for the CAD Dimension Calculator Database (cad-dimension-calculator-signature).
Run: python3 demo-cad-dimension-calculator-signature.py
The calculator computes from the numbers given.
"""
# cad-dimension-calculator-signature record 1: What A CAD Dimension Calculator Is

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
    nominal = inp.get("nominal")
    tp = inp.get("tolerance_plus")
    tm = inp.get("tolerance_minus")
    if not _is_num(nominal) or nominal < 0 or nominal > 10000:
        return {"error": "The nominal must be a number from zero to ten thousand."}
    if not _is_num(tp) or tp < 0 or tp > 100:
        return {"error": "The plus tolerance must be a number from zero to one hundred."}
    if not _is_num(tm) or tm < 0 or tm > 100:
        return {"error": "The minus tolerance must be a number from zero to one hundred."}
    max_v = _r5(nominal + tp)
    min_v = _r5(nominal - tm)
    range_v = _r5(tp + tm)
    mean_v = _r5((max_v + min_v) / 2)
    return {"nominal": _r5(nominal), "tolerance_plus": _r5(tp), "tolerance_minus": _r5(tm),
            "maximum": max_v, "minimum": min_v, "tolerance_range": range_v, "mean": mean_v}

def _inputs_phrase(inp):
    return (f"nominal {_fmt(inp.get('nominal'))} with a plus tolerance of {_fmt(inp.get('tolerance_plus'))} "
            f"and a minus tolerance of {_fmt(inp.get('tolerance_minus'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The maximum is the nominal plus the plus tolerance, which is {_fmt(res['nominal'])} plus "
            f"{_fmt(res['tolerance_plus'])}, which is {_fmt(res['maximum'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The maximum is {_fmt(inp.get('nominal'))} plus {_fmt(inp.get('tolerance_plus'))}, which is {_fmt(res['maximum'])}.",
            f"The minimum is {_fmt(inp.get('nominal'))} minus {_fmt(inp.get('tolerance_minus'))}, which is {_fmt(res['minimum'])}.",
            f"The mean is {_fmt(res['maximum'])} plus {_fmt(res['minimum'])} over two, which is {_fmt(res['mean'])}."]

def alt_line(inp, res):
    return (f"Work it from the ends: {_fmt(res['maximum'])} plus {_fmt(res['minimum'])} over two "
            f"is {_fmt(res['mean'])}, the mean.")

def alt_agrees(inp, res):
    return _r5((res["maximum"] + res["minimum"]) / 2) == res["mean"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"maximum {_fmt(res['maximum'])}",
            f"minimum {_fmt(res['minimum'])}",
            f"tolerance range {_fmt(res['tolerance_range'])}",
            f"mean {_fmt(res['mean'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        nominal = rng.randrange(10, 101)
        tp = rng.randrange(0, 11) / 10.0
        tm = rng.randrange(0, 11) / 10.0
        if _r5(tp + tm) > 1:
            over += 1
    return f"100 seeded dimensions: {over} with a tolerance range over one and {100 - over} at or under it."

inputs = {'nominal': 50, 'tolerance_plus': 0.1, 'tolerance_minus': 0.05}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

