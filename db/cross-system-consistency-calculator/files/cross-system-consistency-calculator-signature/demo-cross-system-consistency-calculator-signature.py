"""Demo program for the Cross System Consistency Calculator Database (cross-system-consistency-calculator-signature).
Run: python3 demo-cross-system-consistency-calculator-signature.py
The calculator computes from the numbers given.
"""
# cross-system-consistency-calculator-signature record 1: What A Cross System Consistency Calculator Is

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

def calc_compute(inp):
    systems = inp.get("systems")
    checks = inp.get("checks")
    matches = inp.get("matches")
    if not _is_whole(systems) or systems < 2:
        return {"error": "The systems must be a whole number of two or more."}
    if not _is_whole(checks) or checks < 1:
        return {"error": "The checks must be a whole number of one or more."}
    if not _is_whole(matches) or matches < 0:
        return {"error": "The matches must be a whole number that is not negative."}
    if matches > checks:
        return {"error": "The matches cannot be more than the checks."}
    score = _r5(matches / checks)
    return {"systems": int(systems), "checks": int(checks), "matches": int(matches),
            "consistency_score": score,
            "mismatch_rate": _r5(1 - score),
            "mismatches": int(checks) - int(matches),
            "checks_per_system": _r5(checks / systems),
            "matches_per_system": _r5(matches / systems),
            "score_percent": _r5(score * 100)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('systems'))} systems with {_fmt(inp.get('checks'))} checks")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"{_fmt(inp.get('matches'))} matches over {_fmt(inp.get('checks'))} checks "
            f"give a consistency score of {_fmt(res['consistency_score'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The consistency score is {_fmt(inp.get('matches'))} matches over {_fmt(inp.get('checks'))} checks, which is {_fmt(res['consistency_score'])}.",
            f"The mismatches are {_fmt(inp.get('checks'))} checks minus {_fmt(inp.get('matches'))} matches, which is {_fmt(res['mismatches'])}.",
            f"The checks per system are {_fmt(inp.get('checks'))} checks over {_fmt(inp.get('systems'))} systems, which is {_fmt(res['checks_per_system'])}."]

def alt_line(inp, res):
    return (f"Add the rates again: {_fmt(res['consistency_score'])} score plus {_fmt(res['mismatch_rate'])} mismatch rate "
            f"give the whole of one.")

def alt_agrees(inp, res):
    return _r5(inp.get("matches") / inp.get("checks")) == res["consistency_score"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"consistency score {_fmt(res['consistency_score'])}",
            f"mismatch rate {_fmt(res['mismatch_rate'])}",
            f"mismatches {_fmt(res['mismatches'])}",
            f"checks per system {_fmt(res['checks_per_system'])}",
            f"matches per system {_fmt(res['matches_per_system'])}",
            f"score percent {_fmt(res['score_percent'])}"]

def seeded_hundred():
    rng = random.Random(720)
    over = 0
    for _ in range(100):
        checks = rng.randrange(10, 201)
        matches = rng.randrange(0, checks + 1)
        if matches / checks >= 0.9:
            over += 1
    return f"100 seeded system sets: {over} with a score of nine tenths or more and {100 - over} below it."

inputs = {'systems': 6, 'checks': 120, 'matches': 114}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

