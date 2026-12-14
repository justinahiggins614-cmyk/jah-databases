"""Demo program for the Signature To Code Calculator Database (signature-to-code-calculator-signature).
Run: python3 demo-signature-to-code-calculator-signature.py
The calculator computes from the numbers given.
"""
# signature-to-code-calculator-signature record 1: What A Signature To Code Calculator Is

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
    text = inp.get("signature_text")
    base = inp.get("code_base")
    if not _is_str(text) or text == "":
        return {"error": "The signature text must be text that is not empty."}
    if not _is_whole(base) or base < 1:
        return {"error": "The code base must be a whole number of one or more."}
    chars = len(text)
    letters = _count_letters(text)
    total = _letter_sum(text)
    code = total * int(base)
    return {"signature_text": text, "code_base": int(base),
            "characters": chars, "letters": letters,
            "letter_sum": total, "code_number": code,
            "check_digit": code % 9}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('signature_text'))} at code base "
            f"{_fmt(inp.get('code_base'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The code number is the letter sum of {_fmt(res['letter_sum'])} times "
            f"the code base of {_fmt(inp.get('code_base'))}, which is {_fmt(res['code_number'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The signature holds {_fmt(res['characters'])} characters, of which {_fmt(res['letters'])} are letters.",
            f"The letter sum is {_fmt(res['letter_sum'])}.",
            f"The code number is {_fmt(res['letter_sum'])} times {_fmt(inp.get('code_base'))}, which is {_fmt(res['code_number'])}, and the check digit is {_fmt(res['check_digit'])}."]

def alt_line(inp, res):
    return (f"Work it back: the code number over the code base is "
            f"{_fmt(_r5(res['code_number'] / res['code_base']))}, the same letter sum.")

def alt_agrees(inp, res):
    return abs(res["code_number"] / res["code_base"] - res["letter_sum"]) <= 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"characters {_fmt(res['characters'])}",
            f"letters {_fmt(res['letters'])}",
            f"letter sum {_fmt(res['letter_sum'])}",
            f"code number {_fmt(res['code_number'])}",
            f"check digit {_fmt(res['check_digit'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        name = rng.choice(["Ada Lovelace", "Grace Hopper", "Alan Turing",
                           "Katherine Johnson", "Mary Anning", "Charles Babbage"])
        base = rng.randrange(1, 21)
        if _letter_sum(name) * base > 500:
            over += 1
    return f"100 seeded signatures: {over} with a code number over 500 and {100 - over} at or under it."

inputs = {'signature_text': 'Ada Lovelace', 'code_base': 8}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

