"""Demo program for the Phonology Calculator Database (phonology-calculator-signature).
Run: python3 demo-phonology-calculator-signature.py
The calculator computes from the numbers given.
"""
# phonology-calculator-signature record 1: What A Phonology Calculator Is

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
    # values raise honestly instead of flooring infinity. The fractional
    # comparison below matches Math.round at every magnitude; the old
    # floor(v*1e5+0.5) diverged once v*1e5 reached 2**52, where doubles are
    # integral and +0.5 rounds to nearest-even (FMFG equation probe).
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    y = float(v) * 100000
    f = math.floor(y)
    r = (f + 1) / 100000 if y - f >= 0.5 else f / 100000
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
    phonemes = inp.get("phonemes")
    if not _is_whole(phonemes) or phonemes < 1 or phonemes > 200:
        return {"error": "The phonemes must be a whole number from one to two hundred."}
    rules = inp.get("rules")
    if not _is_whole(rules) or rules < 1 or rules > 100:
        return {"error": "The rules must be a whole number from one to one hundred."}
    forms = inp.get("forms")
    if not _is_whole(forms) or forms < 1 or forms > 10000:
        return {"error": "The forms must be a whole number from one to ten thousand."}
    fpp = _r5(forms / phonemes)
    rpp = _r5(rules / phonemes)
    fpr = _r5(forms / rules)
    fprp = _r5(forms / (rules * phonemes))
    return {"phonemes": int(phonemes), "rules": int(rules), "forms": int(forms), "forms_per_phoneme": fpp, "rules_per_phoneme": rpp, "forms_per_rule": fpr, "forms_per_rule_phoneme": fprp}
def _inputs_phrase(inp):
    return f"a language of {_fmt(inp.get('phonemes'))} phonemes with {_fmt(inp.get('rules'))} rules and {_fmt(inp.get('forms'))} forms" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The forms per phoneme are {_fmt(inp.get('forms'))} over {_fmt(inp.get('phonemes'))}, which is {_fmt(res['forms_per_phoneme'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The forms per phoneme are {_fmt(inp.get('forms'))} over {_fmt(inp.get('phonemes'))}, which is {_fmt(res['forms_per_phoneme'])}." , f"The rules per phoneme are {_fmt(inp.get('rules'))} over {_fmt(inp.get('phonemes'))}, which is {_fmt(res['rules_per_phoneme'])}." , f"The forms per rule are {_fmt(inp.get('forms'))} over {_fmt(inp.get('rules'))}, which is {_fmt(res['forms_per_rule'])}." ]
def alt_line(inp, res):
    return f"Check the forms the other way: the forms per rule times the rules are {_fmt(_r5(res['forms_per_rule'] * res['rules']))}, which is the forms." 
def alt_agrees(inp, res):
    return abs(res["forms_per_rule"] * res["rules"] - res["forms"]) <= 0.01
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"forms per phoneme {_fmt(res['forms_per_phoneme'])}", f"rules per phoneme {_fmt(res['rules_per_phoneme'])}", f"forms per rule {_fmt(res['forms_per_rule'])}", f"forms per rule phoneme {_fmt(res['forms_per_rule_phoneme'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        p = rng.randrange(1, 201)
        f = rng.randrange(1, 10001)
        if f / p > 5:
            over += 1
    return f'100 seeded languages: {over} with over five forms per phoneme and {100 - over} at or under five.'

inputs = {'phonemes': 44, 'rules': 12, 'forms': 240}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

