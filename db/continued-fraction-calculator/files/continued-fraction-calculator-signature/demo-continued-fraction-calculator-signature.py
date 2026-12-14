"""Demo program for the Continued Fraction Calculator Database (continued-fraction-calculator-signature).
Run: python3 demo-continued-fraction-calculator-signature.py
The calculator computes from the numbers given.
"""
# continued-fraction-calculator-signature record 1: What A Continued Fraction Calculator Is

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

def _cf_terms(num, den):
    terms = []
    while den:
        q = num // den
        terms.append(q)
        num, den = den, num - q * den
    return terms

def _cf_convergents(terms):
    out = []
    pn2, pn1 = 0, 1
    qn2, qn1 = 1, 0
    for a in terms:
        pn, qn = a * pn1 + pn2, a * qn1 + qn2
        out.append((pn, qn))
        pn2, pn1, qn2, qn1 = pn1, pn, qn1, qn
    return out

def calc_compute(inp):
    num = inp.get("numerator")
    den = inp.get("denominator")
    if not _is_whole(num) or num < 0 or num > 100000:
        return {"error": "The numerator must be a whole number from zero to one hundred thousand."}
    if not _is_whole(den) or den < 1 or den > 100000:
        return {"error": "The denominator must be a whole number from one to one hundred thousand."}
    num = int(num)
    den = int(den)
    terms = _cf_terms(num, den)
    conv = _cf_convergents(terms)
    last_num, last_den = conv[-1]
    return {"numerator": num, "denominator": den,
            "term_count": len(terms), "first_term": terms[0], "last_term": terms[-1],
            "convergent_num": last_num, "convergent_den": last_den,
            "first_error": _r5(abs(num / den - terms[0]))}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('numerator'))} over {_fmt(inp.get('denominator'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"{_fmt(inp.get('numerator'))} over {_fmt(inp.get('denominator'))} has "
            f"{_fmt(res['term_count'])} continued fraction terms, ending in {_fmt(res['last_term'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The first term is the whole part of {_fmt(inp.get('numerator'))} over {_fmt(inp.get('denominator'))}, which is {_fmt(res['first_term'])}.",
            f"The last convergent is {_fmt(res['convergent_num'])} over {_fmt(res['convergent_den'])}, the value itself reduced.",
            f"The first error is the value minus the first term, which is {_fmt(res['first_error'])}."]

def alt_line(inp, res):
    return (f"Rebuild the value from the last convergent: {_fmt(res['convergent_num'])} over "
            f"{_fmt(res['convergent_den'])} is the same value as {_fmt(inp.get('numerator'))} over {_fmt(inp.get('denominator'))}.")

def alt_agrees(inp, res):
    terms = _cf_terms(int(inp.get("numerator")), int(inp.get("denominator")))
    conv = _cf_convergents(terms)
    return conv[-1] == (res["convergent_num"], res["convergent_den"])

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"term count {_fmt(res['term_count'])}",
            f"first term {_fmt(res['first_term'])}",
            f"last term {_fmt(res['last_term'])}",
            f"convergent numerator {_fmt(res['convergent_num'])}",
            f"convergent denominator {_fmt(res['convergent_den'])}",
            f"first error {_fmt(res['first_error'])}"]

def seeded_hundred():
    rng = random.Random(723)
    over = 0
    for _ in range(100):
        num = rng.randrange(0, 100001)
        den = rng.randrange(1, 100001)
        if len(_cf_terms(num, den)) > 3:
            over += 1
    return f"100 seeded fractions: {over} with more than three terms and {100 - over} with three or fewer."

inputs = {'numerator': 698, 'denominator': 200}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

