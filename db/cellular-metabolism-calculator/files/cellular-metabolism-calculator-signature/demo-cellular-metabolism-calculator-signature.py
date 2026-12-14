"""Demo program for the Cellular Metabolism Calculator Database (cellular-metabolism-calculator-signature).
Run: python3 demo-cellular-metabolism-calculator-signature.py
The calculator computes from the numbers given.
"""
# cellular-metabolism-calculator-signature record 1: What A Cellular Metabolism Calculator Is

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
    glucose = inp.get("glucose")
    atp_per = inp.get("atp_per_glucose")
    if not _is_num(glucose) or glucose < 0:
        return {"error": "The glucose must be a number that is not negative."}
    if not _is_num(atp_per) or atp_per < 0 or atp_per > 100:
        return {"error": "The ATP per glucose must be a number from zero to one hundred."}
    atp = _r5(glucose * atp_per)
    return {"glucose": glucose, "atp_per_glucose": atp_per,
            "atp": atp, "energy_kj": _r5(atp * 30.5)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('glucose'))} glucose with {_fmt(inp.get('atp_per_glucose'))} ATP per glucose")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The ATP is {_fmt(inp.get('glucose'))} times {_fmt(inp.get('atp_per_glucose'))}, "
            f"which is {_fmt(res['atp'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The ATP is {_fmt(inp.get('glucose'))} times {_fmt(inp.get('atp_per_glucose'))}, which is {_fmt(res['atp'])}.",
            f"The energy is the ATP times thirty and a half, which is {_fmt(res['energy_kj'])}.",
            f"The glucose is {_fmt(inp.get('glucose'))} and the ATP per glucose is {_fmt(inp.get('atp_per_glucose'))}."]

def alt_line(inp, res):
    return (f"Work it the other way: the energy over thirty and a half is "
            f"{_fmt(res['energy_kj'])} over thirty and a half, which is "
            f"{_fmt(_r5(res['energy_kj'] / 30.5))}, the ATP.")

def alt_agrees(inp, res):
    return _r5(res["energy_kj"] / 30.5) == res["atp"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"ATP {_fmt(res['atp'])}",
            f"energy {_fmt(res['energy_kj'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        glucose = rng.randrange(1, 21)
        atp_per = rng.randrange(20, 40)
        if glucose * atp_per > 400:
            over += 1
    return f"100 seeded cells: {over} with more than four hundred ATP and {100 - over} at or under it."

inputs = {'glucose': 10, 'atp_per_glucose': 32}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

