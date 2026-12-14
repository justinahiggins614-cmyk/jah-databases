"""Demo program for the Extremal Combinatorics Calculator Database (extremal-combinatorics-calculator-signature).
Run: python3 demo-extremal-combinatorics-calculator-signature.py
The calculator computes from the numbers given.
"""
# extremal-combinatorics-calculator-signature record 1: What A Extremal Combinatorics Calculator Is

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
    n = inp.get("vertices")
    r = inp.get("parts")
    if not _is_whole(n) or n < 0 or n > 30:
        return {"error": "The vertices must be a whole number from zero to thirty."}
    if not _is_whole(r) or r < 1:
        return {"error": "The parts must be a whole number of one or more."}
    n, r = int(n), int(r)
    if n >= 1 and r > n:
        return {"error": "The parts cannot be more than the vertices."}
    q, rem = divmod(n, r)
    total = n * (n - 1) // 2
    edges = total - rem * (q + 1) * q // 2 - (r - rem) * q * (q - 1) // 2
    return {"vertices": n, "parts": r, "total_pairs": total,
            "turan_edges": edges, "internal_pairs": total - edges,
            "large_part": q + 1 if rem > 0 else q, "small_part": q}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('vertices'))} vertices in "
            f"{_fmt(inp.get('parts'))} parts")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The Turan edges are {_fmt(res['total_pairs'])} total pairs minus "
            f"{_fmt(res['internal_pairs'])} inside pairs, which is {_fmt(res['turan_edges'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    n = int(inp.get("vertices"))
    r = int(inp.get("parts"))
    q, rem = divmod(n, r)
    return [f"The total pairs are {_fmt(n)} times {_fmt(n - 1)} over two, which is {_fmt(res['total_pairs'])}.",
            f"The parts are as equal as possible: {_fmt(rem)} part{'s' if rem != 1 else ''} of {_fmt(q + 1)} and {_fmt(r - rem)} part{'s' if (r - rem) != 1 else ''} of {_fmt(q)}.",
            f"The inside pairs are {_fmt(res['internal_pairs'])}, so the Turan edges are {_fmt(res['total_pairs'])} minus {_fmt(res['internal_pairs'])}, which is {_fmt(res['turan_edges'])}."]

def alt_line(inp, res):
    return (f"Add them back: the Turan edges plus the inside pairs are "
            f"{_fmt(res['turan_edges'] + res['internal_pairs'])}, the total pairs.")

def alt_agrees(inp, res):
    return res["turan_edges"] + res["internal_pairs"] == res["total_pairs"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"Turan edges {_fmt(res['turan_edges'])}",
            f"total pairs {_fmt(res['total_pairs'])}",
            f"inside pairs {_fmt(res['internal_pairs'])}",
            f"large part {_fmt(res['large_part'])}",
            f"small part {_fmt(res['small_part'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(0, 11)
        r = rng.randrange(1, max(2, n + 1))
        if r > n and n >= 1:
            r = n
        q, rem = divmod(n, r)
        total = n * (n - 1) // 2
        edges = total - rem * (q + 1) * q // 2 - (r - rem) * q * (q - 1) // 2
        if edges > 10:
            over += 1
    return f"100 seeded Turan graphs: {over} with more than ten edges and {100 - over} at or under it."

inputs = {'vertices': 6, 'parts': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

