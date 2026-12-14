"""Demo program for the Genomic Distance Calculator Database (genomic-distance-calculator-signature).
Run: python3 demo-genomic-distance-calculator-signature.py
The calculator computes from the numbers given.
"""
# genomic-distance-calculator-signature record 1: What A Genomic Distance Calculator Is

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
    length = inp.get("length")
    mm = inp.get("mismatches")
    gaps = inp.get("gaps")
    if not _is_whole(length) or length < 1 or length > 100000:
        return {"error": "The length must be a whole number from one to one hundred thousand."}
    length = int(length)
    for key, val in (("mismatches", mm), ("gaps", gaps)):
        if not _is_whole(val) or val < 0 or val > 100000:
            return {"error": "Each difference count must be a whole number from zero to one hundred thousand."}
    mm, gaps = int(mm), int(gaps)
    if mm + gaps > length:
        return {"error": "The mismatches and gaps together must not exceed the length."}
    matches = length - mm - gaps
    return {"length": length, "mismatches": mm, "gaps": gaps,
            "matches": matches,
            "identity": _r5(matches / length),
            "distance": _r5((mm + gaps) / length)}

def _inputs_phrase(inp):
    return (f"A length of {_fmt(inp.get('length'))} with {_fmt(inp.get('mismatches'))} mismatches "
            f"and {_fmt(inp.get('gaps'))} gaps")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The matches are {_fmt(inp.get('length'))} minus {_fmt(inp.get('mismatches'))} "
            f"minus {_fmt(inp.get('gaps'))}, which is {_fmt(res['matches'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The matches are {_fmt(inp.get('length'))} minus {_fmt(inp.get('mismatches'))} minus {_fmt(inp.get('gaps'))}, which is {_fmt(res['matches'])}.",
            f"The identity is {_fmt(res['matches'])} over {_fmt(inp.get('length'))}, which is {_fmt(res['identity'])}.",
            f"The distance is {_fmt(inp.get('mismatches'))} plus {_fmt(inp.get('gaps'))} over {_fmt(inp.get('length'))}, which is {_fmt(res['distance'])}."]

def alt_line(inp, res):
    return (f"Work it the other way: the matches plus the mismatches plus the gaps are "
            f"{_fmt(res['matches'])} plus {_fmt(inp.get('mismatches'))} plus {_fmt(inp.get('gaps'))}, which is "
            f"{_fmt(res['matches'] + inp.get('mismatches') + inp.get('gaps'))}, the length.")

def alt_agrees(inp, res):
    return res["matches"] + inp.get("mismatches") + inp.get("gaps") == res["length"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"matches {_fmt(res['matches'])}",
            f"identity {_fmt(res['identity'])}",
            f"distance {_fmt(res['distance'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        length = rng.randrange(50, 250)
        mm = rng.randrange(0, 20)
        gaps = rng.randrange(0, 10)
        if mm + gaps > length:
            continue
        if (length - mm - gaps) / length > 0.9:
            over += 1
    return f"100 seeded alignments: {over} with an identity above nine tenths and {100 - over} at or under it."

inputs = {'length': 100, 'mismatches': 4, 'gaps': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

