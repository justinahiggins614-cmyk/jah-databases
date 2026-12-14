"""Demo program for the Signature Identity Calculator Database (signature-identity-calculator-signature).
Run: python3 demo-signature-identity-calculator-signature.py
The calculator computes from the numbers given.
"""
# signature-identity-calculator-signature record 1: What A Signature Identity Calculator Is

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

def calc_compute(inp):
    name = inp.get("name")
    year = inp.get("year")
    if not isinstance(name, str) or len(name) == 0 or len(name) > 100:
        return {"error": "The name must be a non-empty text of at most one hundred characters."}
    if not _is_whole(year) or year < 0 or year > 9999:
        return {"error": "The year must be a whole number from zero to nine thousand nine hundred and ninety-nine."}
    h = _fnv1a(name + "|" + str(int(year)))
    return {"name": name, "year": int(year), "length": len(name),
            "hash": h, "hash_hex": format(h, "08x"), "check": h % 97}

def _inputs_phrase(inp):
    return (f"the name \"{_fmt(inp.get('name'))}\" in the year {_fmt(inp.get('year'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The hash is {res['hash_hex']}, and the check number is {_fmt(res['check'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The name holds {_fmt(res['length'])} characters.",
            f"The hash of the name joined to the year is {_fmt(res['hash'])}, written {res['hash_hex']} in hex.",
            f"The check number is {_fmt(res['hash'])} modulo ninety-seven, which is {_fmt(res['check'])}."]

def alt_line(inp, res):
    return (f"Work the check back: {_fmt(res['check'])} plus ninety-seven times "
            f"{_fmt(res['hash'] // 97)} is {_fmt(res['hash'])}.")

def alt_agrees(inp, res):
    return res["check"] + 97 * (res["hash"] // 97) == res["hash"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"length {_fmt(res['length'])}",
            f"hash {_fmt(res['hash'])}",
            f"hash code {res['hash_hex']}",
            f"check number {_fmt(res['check'])}"]

def seeded_hundred():
    rng = random.Random(7)
    names = ["Ada", "Bob", "Eve", "Max", "Zoe", "Kim", "Sam", "Lou", "Ann", "Tom"]
    over = 0
    for _ in range(100):
        name = rng.choice(names)
        year = rng.randrange(1900, 2027)
        h = _fnv1a(name + "|" + str(year))
        if h % 97 > 48:
            over += 1
    return f"100 seeded identities: {over} with a check number over forty-eight and {100 - over} at or under it."

inputs = {'name': 'Adam', 'year': 2000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

