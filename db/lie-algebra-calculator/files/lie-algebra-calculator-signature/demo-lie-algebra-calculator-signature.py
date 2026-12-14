"""Demo program for the Lie Algebra Calculator Database (lie-algebra-calculator-signature).
Run: python3 demo-lie-algebra-calculator-signature.py
The calculator computes from the numbers given.
"""
# lie-algebra-calculator-signature record 1: What A Lie Algebra Calculator Is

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
    a1 = inp.get("a1")
    a2 = inp.get("a2")
    a3 = inp.get("a3")
    b1 = inp.get("b1")
    b2 = inp.get("b2")
    b3 = inp.get("b3")
    if not _is_num(a1) or a1 < -1000 or a1 > 1000:
        return {"error": "The first vector first part must be a number from -1000 to 1000."}
    if not _is_num(a2) or a2 < -1000 or a2 > 1000:
        return {"error": "The first vector second part must be a number from -1000 to 1000."}
    if not _is_num(a3) or a3 < -1000 or a3 > 1000:
        return {"error": "The first vector third part must be a number from -1000 to 1000."}
    if not _is_num(b1) or b1 < -1000 or b1 > 1000:
        return {"error": "The second vector first part must be a number from -1000 to 1000."}
    if not _is_num(b2) or b2 < -1000 or b2 > 1000:
        return {"error": "The second vector second part must be a number from -1000 to 1000."}
    if not _is_num(b3) or b3 < -1000 or b3 > 1000:
        return {"error": "The second vector third part must be a number from -1000 to 1000."}
    cx_u = a2 * b3 - a3 * b2
    cy_u = a3 * b1 - a1 * b3
    cz_u = a1 * b2 - a2 * b1
    bracket_x = _r5(cx_u)
    bracket_y = _r5(cy_u)
    bracket_z = _r5(cz_u)
    bracket_norm = _r5(math.sqrt(cx_u * cx_u + cy_u * cy_u + cz_u * cz_u))
    return {"a1": a1, "a2": a2, "a3": a3, "b1": b1, "b2": b2, "b3": b3, "bracket_x": bracket_x, "bracket_y": bracket_y, "bracket_z": bracket_z, "bracket_norm": bracket_norm}
def _inputs_phrase(inp):
    return f"a lie algebra calculator with first vector first part {_fmt(inp.get('a1'))}, first vector second part {_fmt(inp.get('a2'))}, first vector third part {_fmt(inp.get('a3'))}, second vector first part {_fmt(inp.get('b1'))}, second vector second part {_fmt(inp.get('b2'))} and second vector third part {_fmt(inp.get('b3'))}"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The bracket first part is {_fmt(res['bracket_x'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The bracket first part is {_fmt(res['bracket_x'])}.", f"The bracket second part is {_fmt(res['bracket_y'])}.", f"The bracket third part is {_fmt(res['bracket_z'])}."]
def alt_line(inp, res):
    return f"Check the bracket the other way: the bracket norm squared is {_fmt(_r5(res['bracket_norm'] * res['bracket_norm']))}, which is the bracket parts squared and added."
def alt_agrees(inp, res):
    return abs(res["bracket_norm"] ** 2 - (res["bracket_x"] ** 2 + res["bracket_y"] ** 2 + res["bracket_z"] ** 2)) <= 0.01 * max(1.0, res["bracket_norm"] ** 2)
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"bracket first part {_fmt(res['bracket_x'])}", f"bracket second part {_fmt(res['bracket_y'])}", f"bracket third part {_fmt(res['bracket_z'])}", f"bracket norm {_fmt(res['bracket_norm'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {}
        inp['a1'] = rng.randrange(-100000, 100000 + 1) / 100
        inp['a2'] = rng.randrange(-100000, 100000 + 1) / 100
        inp['a3'] = rng.randrange(-100000, 100000 + 1) / 100
        inp['b1'] = rng.randrange(-100000, 100000 + 1) / 100
        inp['b2'] = rng.randrange(-100000, 100000 + 1) / 100
        inp['b3'] = rng.randrange(-100000, 100000 + 1) / 100
        res = calc_compute(inp)
        if "error" not in res and res['bracket_x'] > -3:
            over += 1
    return f'100 seeded lie algebra calculators: {over} with bracket first part over -3 and {100 - over} at or under it.'

inputs = {'a1': 1, 'a2': 2, 'a3': 3, 'b1': 4, 'b2': 5, 'b3': 6}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

