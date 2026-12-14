"""Demo program for the Name Signature DNA Legacy Calculator Database (name-signature-dna-legacy-calculator-signature).
Run: python3 demo-name-signature-dna-legacy-calculator-signature.py
The calculator computes from the numbers given.
"""
# name-signature-dna-legacy-calculator-signature record 1: What A Name Signature DNA Legacy Calculator Is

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
    name = inp.get("name")
    gen = inp.get("generations")
    if not _is_str(name) or name == "":
        return {"error": "The name must be text that is not empty."}
    if not _is_whole(gen) or gen < 0:
        return {"error": "The generations must be a whole number that is not negative."}
    chars = len(name)
    letters = _count_letters(name)
    vowels = _count_vowels(name)
    total = _letter_sum(name)
    return {"name": name, "generations": int(gen),
            "characters": chars, "letters": letters,
            "vowels": vowels, "consonants": letters - vowels,
            "letter_sum": total, "legacy_code": total,
            "legacy_years": int(gen) * 25}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('name'))} over {_fmt(inp.get('generations'))} generations")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The letter sum of {_fmt(inp.get('name'))} is "
            f"{_fmt(res['letter_sum'])}, so the legacy code is {_fmt(res['legacy_code'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The name holds {_fmt(res['characters'])} characters, of which {_fmt(res['letters'])} are letters.",
            f"The letters divide into {_fmt(res['vowels'])} vowels and {_fmt(res['consonants'])} consonants.",
            f"The letter sum is {_fmt(res['letter_sum'])}, and the legacy years are {_fmt(inp.get('generations'))} times twenty-five, which is {_fmt(res['legacy_years'])}."]

def alt_line(inp, res):
    return (f"Count the letters again from the name: {_fmt(res['letters'])} letters "
            f"give the same letter sum of {_fmt(res['letter_sum'])}.")

def alt_agrees(inp, res):
    return _letter_sum(inp.get("name")) == res["letter_sum"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"characters {_fmt(res['characters'])}",
            f"letters {_fmt(res['letters'])}",
            f"vowels {_fmt(res['vowels'])}",
            f"consonants {_fmt(res['consonants'])}",
            f"letter sum {_fmt(res['letter_sum'])}",
            f"legacy code {_fmt(res['legacy_code'])}",
            f"legacy years {_fmt(res['legacy_years'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        name = rng.choice(["Ada Lovelace", "Grace Hopper", "Alan Turing",
                           "Katherine Johnson", "Mary Anning", "Charles Babbage"])
        gen = rng.randrange(0, 21)
        if _letter_sum(name) > 100:
            over += 1
    return f"100 seeded names: {over} with a legacy code over 100 and {100 - over} at or under it."

inputs = {'name': 'Ada Lovelace', 'generations': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

