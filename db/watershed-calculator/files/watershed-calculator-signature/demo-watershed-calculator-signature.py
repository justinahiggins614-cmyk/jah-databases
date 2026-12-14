"""Demo program for the Watershed Calculator Database (watershed-calculator-signature).
Run: python3 demo-watershed-calculator-signature.py
The calculator computes from the numbers given.
"""
# watershed-calculator-signature record 1: What A Watershed Calculator Is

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
    L = inp.get("L")
    S = inp.get("S")
    if not _is_num(L):
        return {"error": "The length must be a number."}
    if not _is_num(S):
        return {"error": "The slope must be a number."}
    if L <= 0 or S <= 0:
        return {"error": "The length and the slope must both be larger than zero."}
    lp = L ** 0.77
    sp = S ** 0.385
    tc_raw = 0.0078 * lp / sp
    tc = _r5(tc_raw)
    return {"L": L, "S": S, "tc": tc, "l_pow": _r5(lp), "s_pow": _r5(sp),
            "velocity": _r5(L / tc_raw)}

def _inputs_phrase(inp):
    return (f"A length of {_fmt(inp.get('L'))} and a slope of {_fmt(inp.get('S'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The concentration time is seventy-eight ten-thousandths times the length to the seventy-seven hundredths over the slope to the thirty-eight and a half hundredths, "
            f"which is {_fmt(res['tc'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The length power is {_fmt(res['l_pow'])} and the slope power is {_fmt(res['s_pow'])}.",
            f"The concentration time is {_fmt(res['tc'])}.",
            f"The velocity is the length over the concentration time, which is {_fmt(res['velocity'])}."]

def alt_line(inp, res):
    return (f"Work the velocity straight from the inputs: {_fmt(inp.get('L'))} over the unrounded "
            f"concentration time is {_fmt(res['velocity'])}, the velocity.")

def alt_agrees(inp, res):
    tc_raw = 0.0078 * (res["L"] ** 0.77) / (res["S"] ** 0.385)
    return _r5(res["L"] / tc_raw) == res["velocity"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"concentration time {_fmt(res['tc'])}",
            f"length power {_fmt(res['l_pow'])}",
            f"slope power {_fmt(res['s_pow'])}",
            f"velocity {_fmt(res['velocity'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        L = rng.randrange(100, 2000)
        S = rng.randrange(1, 10) / 100
        if 0.0078 * (L ** 0.77) / (S ** 0.385) > 10:
            over += 1
    return f"100 seeded watersheds: {over} with a concentration time above ten and {100 - over} at or under it."

inputs = {'L': 1000.0, 'S': 0.01}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

