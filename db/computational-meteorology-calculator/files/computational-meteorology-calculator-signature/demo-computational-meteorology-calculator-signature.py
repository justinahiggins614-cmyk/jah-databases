"""Demo program for the Computational Meteorology Calculator Database (computational-meteorology-calculator-signature).
Run: python3 demo-computational-meteorology-calculator-signature.py
The calculator computes from the numbers given.
"""
# computational-meteorology-calculator-signature record 1: What A Computational Meteorology Calculator Is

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
    T = inp.get("T")
    RH = inp.get("RH")
    if not _is_num(T):
        return {"error": "The temperature must be a number."}
    if not _is_num(RH):
        return {"error": "The humidity must be a number."}
    if RH <= 0 or RH > 100:
        return {"error": "The humidity must lie between zero and one hundred."}
    a_raw = math.log(RH / 100) + 17.27 * T / (237.7 + T)
    if a_raw >= 17.27:
        return {"error": "The dew point is not defined for these inputs."}
    alpha = _r5(a_raw)
    dew = _r5(237.7 * a_raw / (17.27 - a_raw))
    return {"T": T, "RH": RH, "alpha": alpha, "dew_point": dew,
            "spread": _r5(T - dew)}

def _inputs_phrase(inp):
    return (f"A temperature of {_fmt(inp.get('T'))} and a humidity of {_fmt(inp.get('RH'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The dew point is the temperature where the air turns saturated, "
            f"which is {_fmt(res['dew_point'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The alpha is the log of the humidity share plus the temperature term, which is {_fmt(res['alpha'])}.",
            f"The dew point is {_fmt(res['dew_point'])}.",
            f"The spread is the temperature minus the dew point, which is {_fmt(res['spread'])}."]

def alt_line(inp, res):
    return (f"Work the spread straight from the inputs: {_fmt(inp.get('T'))} minus "
            f"{_fmt(res['dew_point'])} is {_fmt(res['spread'])}, the spread.")

def alt_agrees(inp, res):
    return _r5(res["T"] - res["dew_point"]) == res["spread"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"alpha {_fmt(res['alpha'])}",
            f"dew point {_fmt(res['dew_point'])}",
            f"spread {_fmt(res['spread'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        T = rng.randrange(-10, 40)
        RH = rng.randrange(10, 100)
        a_raw = math.log(RH / 100) + 17.27 * T / (237.7 + T)
        td = 237.7 * a_raw / (17.27 - a_raw)
        if td > 10:
            over += 1
    return f"100 seeded mornings: {over} with a dew point above ten and {100 - over} at or under it."

inputs = {'T': 20.0, 'RH': 50.0}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

