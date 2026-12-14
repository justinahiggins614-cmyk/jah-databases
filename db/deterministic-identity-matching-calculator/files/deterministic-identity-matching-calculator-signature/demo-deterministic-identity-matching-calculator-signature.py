"""Demo program for the Deterministic Identity Matching Calculator Database (deterministic-identity-matching-calculator-signature).
Run: python3 demo-deterministic-identity-matching-calculator-signature.py
The calculator computes from the numbers given.
"""
# deterministic-identity-matching-calculator-signature record 1: What A Deterministic Identity Matching Calculator Is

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
        return "MATCH"
    if score >= 0.5:
        return "PARTIAL"
    return "NO MATCH"

def calc_compute(inp):
    na = inp.get("name_a")
    nb = inp.get("name_b")
    ya = inp.get("birth_year_a")
    yb = inp.get("birth_year_b")
    ca = inp.get("city_a")
    cb = inp.get("city_b")
    if not _is_str(na) or na == "":
        return {"error": "The first name must be text that is not empty."}
    if not _is_str(nb) or nb == "":
        return {"error": "The second name must be text that is not empty."}
    if not _is_whole(ya) or ya < 0:
        return {"error": "The first birth year must be a whole number that is not negative."}
    if not _is_whole(yb) or yb < 0:
        return {"error": "The second birth year must be a whole number that is not negative."}
    if not _is_str(ca) or ca == "":
        return {"error": "The first city must be text that is not empty."}
    if not _is_str(cb) or cb == "":
        return {"error": "The second city must be text that is not empty."}
    name_match = 1 if _norm_text(na) == _norm_text(nb) else 0
    year_match = 1 if int(ya) == int(yb) else 0
    city_match = 1 if _norm_text(ca) == _norm_text(cb) else 0
    matching = name_match + year_match + city_match
    score = _r5(matching / 3)
    return {"name_a": na, "name_b": nb,
            "birth_year_a": int(ya), "birth_year_b": int(yb),
            "city_a": ca, "city_b": cb,
            "fields_compared": 3, "fields_matching": matching,
            "name_match": name_match, "year_match": year_match,
            "city_match": city_match,
            "match_score": score, "verdict": _verdict(score)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('name_a'))}, {_fmt(inp.get('birth_year_a'))}, "
            f"{_fmt(inp.get('city_a'))} against {_fmt(inp.get('name_b'))}, "
            f"{_fmt(inp.get('birth_year_b'))}, {_fmt(inp.get('city_b'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The name matches {_fmt(res['name_match'])}, the birth year matches "
            f"{_fmt(res['year_match'])}, and the city matches {_fmt(res['city_match'])}, "
            f"so {_fmt(res['fields_matching'])} fields match out of {_fmt(res['fields_compared'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The name matches {_fmt(res['name_match'])}: the two names read the same after normalization.",
            f"The birth year matches {_fmt(res['year_match'])} and the city matches {_fmt(res['city_match'])}.",
            f"The fields matching are {_fmt(res['fields_matching'])} out of {_fmt(res['fields_compared'])}, so the match score is {_fmt(res['match_score'])} and the verdict is {_fmt(res['verdict'])}."]

def alt_line(inp, res):
    return (f"Count the matches again field by field: {_fmt(res['name_match'])} plus "
            f"{_fmt(res['year_match'])} plus {_fmt(res['city_match'])} is {_fmt(res['fields_matching'])}.")

def alt_agrees(inp, res):
    return res["name_match"] + res["year_match"] + res["city_match"] == res["fields_matching"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"fields compared {_fmt(res['fields_compared'])}",
            f"fields matching {_fmt(res['fields_matching'])}",
            f"match score {_fmt(res['match_score'])}",
            f"verdict {_fmt(res['verdict'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        na = rng.choice(["Grace Hopper", "Ada Lovelace", "Alan Turing"])
        nb = rng.choice(["grace hopper", "GRACE HOPPER", "ada lovelace", "alan turing"])
        ya = rng.choice([1906, 1815, 1912])
        yb = rng.choice([1906, 1815, 1912])
        ca = rng.choice(["New York", "London"])
        cb = rng.choice(["New York", "London"])
        matching = (1 if _norm_text(na) == _norm_text(nb) else 0) \
            + (1 if ya == yb else 0) + (1 if _norm_text(ca) == _norm_text(cb) else 0)
        if matching == 3:
            over += 1
    return f"100 seeded record pairs: {over} with a full match and {100 - over} without one."

inputs = {'name_a': 'Grace Hopper', 'name_b': 'grace hopper', 'birth_year_a': 1906, 'birth_year_b': 1906, 'city_a': 'New York', 'city_b': 'New York'}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

