"""Demo program for the Cross-Database Identity Calculator Database (cross-database-identity-calculator-signature).
Run: python3 demo-cross-database-identity-calculator-signature.py
The calculator computes from the numbers given.
"""
# cross-database-identity-calculator-signature record 1: What A Cross-Database Identity Calculator Is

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
    i = inp.get("identities")
    x = inp.get("duplicates")
    d = inp.get("databases")
    if not _is_whole(i) or i < 1 or i > 100000:
        return {"error": "The identities must be a whole number from one to one hundred thousand."}
    if not _is_whole(x) or x < 0 or x > 100000:
        return {"error": "The duplicates must be a whole number from zero to one hundred thousand."}
    if not _is_whole(d) or d < 1 or d > 100:
        return {"error": "The databases must be a whole number from one to one hundred."}
    i = int(i)
    x = int(x)
    d = int(d)
    if x > i:
        return {"error": "The duplicates cannot be more than the identities."}
    return {"identities": i, "duplicates": x, "databases": d,
            "unique_identities": i - x,
            "duplicate_rate": _r5(x / i),
            "identities_per_database": _r5(i / d),
            "cross_links": i * d}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('identities'))} identities with {_fmt(inp.get('duplicates'))} duplicates "
            f"across {_fmt(inp.get('databases'))} databases")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The unique identities are {_fmt(inp.get('identities'))} minus "
            f"{_fmt(inp.get('duplicates'))}, which is {_fmt(res['unique_identities'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The unique identities are {_fmt(inp.get('identities'))} minus {_fmt(inp.get('duplicates'))}, which is {_fmt(res['unique_identities'])}.",
            f"The duplicate rate is {_fmt(inp.get('duplicates'))} over {_fmt(inp.get('identities'))}, which is {_fmt(res['duplicate_rate'])}.",
            f"The cross links are {_fmt(inp.get('identities'))} times {_fmt(inp.get('databases'))}, which is {_fmt(res['cross_links'])}."]

def alt_line(inp, res):
    return (f"Add them back: the unique identities plus the duplicates are "
            f"{_fmt(res['unique_identities'])} plus {_fmt(inp.get('duplicates'))}, which is "
            f"{_fmt(res['unique_identities'] + int(inp.get('duplicates')))}, the identities.")

def alt_agrees(inp, res):
    return res["unique_identities"] + int(inp.get("duplicates")) == int(inp.get("identities"))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"unique identities {_fmt(res['unique_identities'])}",
            f"duplicate rate {_fmt(res['duplicate_rate'])}",
            f"identities per database {_fmt(res['identities_per_database'])}",
            f"cross links {_fmt(res['cross_links'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        i = rng.randrange(1, 1001)
        x = rng.randrange(0, i + 1)
        if x / i > 0.1:
            over += 1
    return f"100 seeded identity sets: {over} with a duplicate rate over one tenth and {100 - over} at or under it."

inputs = {'identities': 1000, 'duplicates': 100, 'databases': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

