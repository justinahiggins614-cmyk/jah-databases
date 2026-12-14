"""Demo program for the Geometric Dimensioning Calculator Database (geometric-dimensioning-calculator-signature).
Run: python3 demo-geometric-dimensioning-calculator-signature.py
The calculator computes from the numbers given.
"""
# geometric-dimensioning-calculator-signature record 1: What A Geometric Dimensioning Calculator Is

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
    mmc = inp.get("mmc_size")
    actual = inp.get("actual_size")
    tol = inp.get("tolerance")
    shift = inp.get("datum_shift")
    if not _is_num(mmc) or mmc < 0 or mmc > 10000:
        return {"error": "The maximum material size must be a number from zero to ten thousand."}
    if not _is_num(actual) or actual < 0 or actual > 10000:
        return {"error": "The actual size must be a number from zero to ten thousand."}
    if not _is_num(tol) or tol < 0 or tol > 100:
        return {"error": "The tolerance must be a number from zero to one hundred."}
    if not _is_num(shift) or shift < 0 or shift > 100:
        return {"error": "The datum shift must be a number from zero to one hundred."}
    bonus = _r5(actual - mmc)
    virtual = _r5(mmc - tol)
    total_tol = _r5(tol + bonus)
    shift_total = _r5(shift)
    return {"mmc_size": _r5(mmc), "actual_size": _r5(actual), "tolerance": _r5(tol),
            "datum_shift": _r5(shift), "bonus_tolerance": bonus, "virtual_condition": virtual,
            "total_tolerance": total_tol, "datum_shift_total": shift_total}

def _inputs_phrase(inp):
    return (f"maximum material size {_fmt(inp.get('mmc_size'))}, actual size {_fmt(inp.get('actual_size'))}, "
            f"tolerance {_fmt(inp.get('tolerance'))}, and datum shift {_fmt(inp.get('datum_shift'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The bonus tolerance is the actual size minus the maximum material size, which is "
            f"{_fmt(res['actual_size'])} minus {_fmt(res['mmc_size'])}, which is "
            f"{_fmt(res['bonus_tolerance'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The bonus tolerance is {_fmt(inp.get('actual_size'))} minus {_fmt(inp.get('mmc_size'))}, which is {_fmt(res['bonus_tolerance'])}.",
            f"The virtual condition is {_fmt(inp.get('mmc_size'))} minus {_fmt(inp.get('tolerance'))}, which is {_fmt(res['virtual_condition'])}.",
            f"The total tolerance is {_fmt(inp.get('tolerance'))} plus {_fmt(res['bonus_tolerance'])}, which is {_fmt(res['total_tolerance'])}."]

def alt_line(inp, res):
    return (f"Work it from the tolerance and the bonus: {_fmt(res['tolerance'])} plus "
            f"{_fmt(res['bonus_tolerance'])} is {_fmt(res['total_tolerance'])}, the total tolerance.")

def alt_agrees(inp, res):
    return _r5(res["tolerance"] + res["bonus_tolerance"]) == res["total_tolerance"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"bonus tolerance {_fmt(res['bonus_tolerance'])}",
            f"virtual condition {_fmt(res['virtual_condition'])}",
            f"total tolerance {_fmt(res['total_tolerance'])}",
            f"datum shift {_fmt(res['datum_shift_total'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        mmc = rng.randrange(100, 1001) / 10.0
        actual = mmc + rng.randrange(0, 51) / 100.0
        if _r5(actual - mmc) > 0.2:
            over += 1
    return f"100 seeded parts: {over} with a bonus tolerance over two tenths and {100 - over} at or under it."

inputs = {'mmc_size': 10, 'actual_size': 10.2, 'tolerance': 0.1, 'datum_shift': 0.05}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

