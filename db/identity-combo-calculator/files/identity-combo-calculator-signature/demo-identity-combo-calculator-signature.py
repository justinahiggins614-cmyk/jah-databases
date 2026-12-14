"""Demo program for the Identity-Combo Calculator Database (identity-combo-calculator-signature).
Run: python3 demo-identity-combo-calculator-signature.py
The calculator computes from the numbers given.
"""
# identity-combo-calculator-signature record 1: What An Identity-Combo Calculator Is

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

def _fnv1a(text):
    h = 0x811c9dc5
    for ch in text:
        h ^= ord(ch)
        h = (h * 0x01000193) & 0xFFFFFFFF
    return h

def _check_name(name):
    return isinstance(name, str) and len(name) > 0 and len(name) <= 100

def _check_year(year):
    return _is_whole(year) and year >= 0 and year <= 9999

def calc_compute(inp):
    n1 = inp.get("name1")
    y1 = inp.get("year1")
    n2 = inp.get("name2")
    y2 = inp.get("year2")
    if not _check_name(n1):
        return {"error": "The first name must be a non-empty text of at most one hundred characters."}
    if not _check_year(y1):
        return {"error": "The first year must be a whole number from zero to nine thousand nine hundred and ninety-nine."}
    if not _check_name(n2):
        return {"error": "The second name must be a non-empty text of at most one hundred characters."}
    if not _check_year(y2):
        return {"error": "The second year must be a whole number from zero to nine thousand nine hundred and ninety-nine."}
    h1 = _fnv1a(n1 + "|" + str(int(y1)))
    h2 = _fnv1a(n2 + "|" + str(int(y2)))
    comb = h1 ^ h2
    return {"name1": n1, "year1": int(y1), "name2": n2, "year2": int(y2),
            "hash1": h1, "hash1_hex": format(h1, "08x"),
            "hash2": h2, "hash2_hex": format(h2, "08x"),
            "combined": comb, "combined_hex": format(comb, "08x"), "check": comb % 97}

def _inputs_phrase(inp):
    return (f"the names \"{_fmt(inp.get('name1'))}\" in the year {_fmt(inp.get('year1'))} "
            f"and \"{_fmt(inp.get('name2'))}\" in the year {_fmt(inp.get('year2'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The combined hash is {_fmt(res['hash1'])} joined with {_fmt(res['hash2'])}, "
            f"which is {_fmt(res['combined'])} in numbers, or {res['combined_hex']} in hex.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The first hash is {_fmt(res['hash1'])}, written {res['hash1_hex']} in hex.",
            f"The second hash is {_fmt(res['hash2'])}, written {res['hash2_hex']} in hex.",
            f"The combined hash is the first joined with the second, which is {_fmt(res['combined'])}, written {res['combined_hex']} in hex."]

def alt_line(inp, res):
    return (f"Join the two hashes again: {_fmt(res['hash1'])} with {_fmt(res['hash2'])} "
            f"gives {_fmt(res['combined'])}, the same combined hash.")

def alt_agrees(inp, res):
    return res["combined"] == (res["hash1"] ^ res["hash2"])

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"first hash {_fmt(res['hash1'])}",
            f"first hash code {res['hash1_hex']}",
            f"second hash {_fmt(res['hash2'])}",
            f"second hash code {res['hash2_hex']}",
            f"combined hash {_fmt(res['combined'])}",
            f"combined hash code {res['combined_hex']}",
            f"check number {_fmt(res['check'])}"]

def seeded_hundred():
    rng = random.Random(7)
    names = ["Ada", "Bob", "Eve", "Max", "Zoe", "Kim", "Sam", "Lou", "Ann", "Tom"]
    over = 0
    for _ in range(100):
        h1 = _fnv1a(rng.choice(names) + "|" + str(rng.randrange(1900, 2027)))
        h2 = _fnv1a(rng.choice(names) + "|" + str(rng.randrange(1900, 2027)))
        if (h1 ^ h2) > 2147483648:
            over += 1
    return f"100 seeded identity pairs: {over} with a combined hash over half the range and {100 - over} at or under it."

inputs = {'name1': 'Adam', 'year1': 2000, 'name2': 'Eve', 'year2': 2000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

