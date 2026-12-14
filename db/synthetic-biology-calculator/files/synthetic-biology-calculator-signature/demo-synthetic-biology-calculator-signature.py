"""Demo program for the Synthetic Biology Calculator Database (synthetic-biology-calculator-signature).
Run: python3 demo-synthetic-biology-calculator-signature.py
The calculator computes from the numbers given.
"""
# synthetic-biology-calculator-signature record 1: What A Synthetic Biology Calculator Is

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
    parts = inp.get("parts")
    length = inp.get("part_length")
    overlap = inp.get("overlap")
    if not _is_whole(parts) or parts < 1 or parts > 100:
        return {"error": "The parts must be a whole number from one to one hundred."}
    if not _is_whole(length) or length < 1 or length > 10000:
        return {"error": "The part length must be a whole number from one to ten thousand."}
    if not _is_whole(overlap) or overlap < 0 or overlap > 10000:
        return {"error": "The overlap must be a whole number from zero to ten thousand."}
    parts, length, overlap = int(parts), int(length), int(overlap)
    if overlap >= length:
        return {"error": "The overlap must be less than the part length."}
    return {"parts": parts, "part_length": length, "overlap": overlap,
            "junctions": parts - 1,
            "total": parts * length - (parts - 1) * overlap}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('parts'))} parts of {_fmt(inp.get('part_length'))} bases "
            f"with an overlap of {_fmt(inp.get('overlap'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The total is {_fmt(inp.get('parts'))} times {_fmt(inp.get('part_length'))} minus "
            f"the junctions times {_fmt(inp.get('overlap'))}, which is {_fmt(res['total'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The junctions are {_fmt(inp.get('parts'))} minus one, which is {_fmt(res['junctions'])}.",
            f"The total is {_fmt(inp.get('parts'))} times {_fmt(inp.get('part_length'))} minus the junctions times {_fmt(inp.get('overlap'))}, which is {_fmt(res['total'])}.",
            f"The parts are {_fmt(inp.get('parts'))} and the part length is {_fmt(inp.get('part_length'))}."]

def alt_line(inp, res):
    return (f"Work it the other way: the total plus the junctions times the overlap is "
            f"{_fmt(res['total'])} plus {_fmt(res['junctions'])} times {_fmt(inp.get('overlap'))}, which is "
            f"{_fmt(res['total'] + res['junctions'] * inp.get('overlap'))}, the parts times the part length.")

def alt_agrees(inp, res):
    return res["total"] + res["junctions"] * inp.get("overlap") == inp.get("parts") * inp.get("part_length")

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"total {_fmt(res['total'])}",
            f"junctions {_fmt(res['junctions'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        parts = rng.randrange(2, 11)
        length = (rng.randrange(1, 21)) * 100
        overlap = rng.randrange(10, 30)
        if parts * length - (parts - 1) * overlap > 5000:
            over += 1
    return f"100 seeded assemblies: {over} with a total above five thousand and {100 - over} at or under it."

inputs = {'parts': 4, 'part_length': 1000, 'overlap': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

