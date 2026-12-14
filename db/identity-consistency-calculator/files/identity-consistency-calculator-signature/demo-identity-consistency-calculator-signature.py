"""Demo program for the Identity Consistency Calculator Database (identity-consistency-calculator-signature).
Run: python3 demo-identity-consistency-calculator-signature.py
The calculator computes from the numbers given.
"""
# identity-consistency-calculator-signature record 1: What A Identity Consistency Calculator Is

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

def _letter_sum(v):
    total = 0
    for ch in str(v):
        if "A" <= ch <= "Z":
            total += ord(ch) - 64
        elif "a" <= ch <= "z":
            total += ord(ch) - 96
    return total

def _count_letters(v):
    return sum(1 for ch in str(v) if ("A" <= ch <= "Z") or ("a" <= ch <= "z"))

def _count_vowels(v):
    return sum(1 for ch in str(v) if ch in "aeiouAEIOU")

def _verdict(score):
    if score == 1:
        return "CONSISTENT"
    if score >= 0.5:
        return "PARTIAL"
    return "INCONSISTENT"

def _agree(a, b):
    return 1 if a == b else 0

def calc_compute(inp):
    names = [inp.get("name_a"), inp.get("name_b"), inp.get("name_c")]
    years = [inp.get("birth_year_a"), inp.get("birth_year_b"), inp.get("birth_year_c")]
    cities = [inp.get("city_a"), inp.get("city_b"), inp.get("city_c")]
    for i, n in enumerate(names):
        if not _is_str(n) or n == "":
            return {"error": "Every name must be text that is not empty."}
    for i, y in enumerate(years):
        if not _is_whole(y) or y < 0:
            return {"error": "Every birth year must be a whole number that is not negative."}
    for i, c in enumerate(cities):
        if not _is_str(c) or c == "":
            return {"error": "Every city must be text that is not empty."}
    nn = [_norm_text(n) for n in names]
    yy = [int(y) for y in years]
    cc = [_norm_text(c) for c in cities]
    pairs = [(0, 1), (0, 2), (1, 2)]
    name_agree = sum(_agree(nn[i], nn[j]) for i, j in pairs)
    year_agree = sum(_agree(yy[i], yy[j]) for i, j in pairs)
    city_agree = sum(_agree(cc[i], cc[j]) for i, j in pairs)
    agreements = name_agree + year_agree + city_agree
    score = _r5(agreements / 9)
    return {"name_a": names[0], "name_b": names[1], "name_c": names[2],
            "birth_year_a": yy[0], "birth_year_b": yy[1], "birth_year_c": yy[2],
            "city_a": cities[0], "city_b": cities[1], "city_c": cities[2],
            "comparisons": 9, "agreements": agreements,
            "name_agreements": name_agree, "year_agreements": year_agree,
            "city_agreements": city_agree,
            "consistency_score": score, "verdict": _verdict(score)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('name_a'))}, {_fmt(inp.get('birth_year_a'))}, {_fmt(inp.get('city_a'))}; "
            f"{_fmt(inp.get('name_b'))}, {_fmt(inp.get('birth_year_b'))}, {_fmt(inp.get('city_b'))}; "
            f"{_fmt(inp.get('name_c'))}, {_fmt(inp.get('birth_year_c'))}, {_fmt(inp.get('city_c'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The name agreements are {_fmt(res['name_agreements'])}, the birth year "
            f"agreements are {_fmt(res['year_agreements'])}, and the city agreements are "
            f"{_fmt(res['city_agreements'])}, so the agreements are {_fmt(res['agreements'])} out of nine.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The three records are compared pair by pair on each field, which is {_fmt(res['comparisons'])} comparisons.",
            f"The name agreements are {_fmt(res['name_agreements'])}, the birth year agreements are {_fmt(res['year_agreements'])}, and the city agreements are {_fmt(res['city_agreements'])}.",
            f"The agreements are {_fmt(res['agreements'])} out of {_fmt(res['comparisons'])}, so the consistency score is {_fmt(res['consistency_score'])} and the verdict is {_fmt(res['verdict'])}."]

def alt_line(inp, res):
    return (f"Add the agreements field by field: {_fmt(res['name_agreements'])} plus "
            f"{_fmt(res['year_agreements'])} plus {_fmt(res['city_agreements'])} is {_fmt(res['agreements'])}.")

def alt_agrees(inp, res):
    return res["name_agreements"] + res["year_agreements"] + res["city_agreements"] == res["agreements"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"comparisons {_fmt(res['comparisons'])}",
            f"agreements {_fmt(res['agreements'])}",
            f"consistency score {_fmt(res['consistency_score'])}",
            f"verdict {_fmt(res['verdict'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        base = rng.choice(["Grace Hopper", "Ada Lovelace", "Alan Turing"])
        names = [base, rng.choice([base.lower(), base.upper(), base]),
                 rng.choice([base.lower(), base.upper(), base])]
        years = [1906, 1906, rng.choice([1906, 1907])]
        if all(_norm_text(n) == _norm_text(base) for n in names) and years[0] == years[1] == years[2]:
            over += 1
    return f"100 seeded record triples: {over} fully consistent and {100 - over} not fully consistent."

inputs = {'name_a': 'Grace Hopper', 'name_b': 'grace hopper', 'name_c': 'GRACE HOPPER', 'birth_year_a': 1906, 'birth_year_b': 1906, 'birth_year_c': 1906, 'city_a': 'New York', 'city_b': 'New York', 'city_c': 'new york'}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

