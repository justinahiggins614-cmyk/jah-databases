"""Demo program for the Codon Translation Calculator Database (codon-translation-calculator-signature).
Run: python3 demo-codon-translation-calculator-signature.py
The calculator computes from the numbers given.
"""
# codon-translation-calculator-signature record 1: What A Codon Translation Calculator Is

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
    bases = inp.get("bases")
    stops = inp.get("stop_codons")
    if not _is_whole(bases) or bases < 0 or bases > 100000:
        return {"error": "The bases must be a whole number from zero to one hundred thousand."}
    bases = int(bases)
    codons = bases // 3
    if not _is_whole(stops) or stops < 0 or stops > codons:
        return {"error": "The stop codons must be a whole number no greater than the codons."}
    stops = int(stops)
    return {"bases": bases, "stop_codons": stops, "codons": codons,
            "coding_codons": codons - stops, "leftover_bases": bases % 3,
            "stop_fraction": _r5(stops / codons) if codons > 0 else 0.0}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('bases'))} bases with {_fmt(inp.get('stop_codons'))} stop codons")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The codons are {_fmt(inp.get('bases'))} divided by three and rounded down, "
            f"which is {_fmt(res['codons'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The codons are {_fmt(inp.get('bases'))} divided by three and rounded down, which is {_fmt(res['codons'])}.",
            f"The coding codons are {_fmt(res['codons'])} minus {_fmt(inp.get('stop_codons'))}, which is {_fmt(res['coding_codons'])}.",
            f"The leftover bases are the remainder of {_fmt(inp.get('bases'))} divided by three, which is {_fmt(res['leftover_bases'])}."]

def alt_line(inp, res):
    return (f"Work it the other way: the coding codons plus the stop codons are "
            f"{_fmt(res['coding_codons'])} plus {_fmt(inp.get('stop_codons'))}, which is "
            f"{_fmt(res['coding_codons'] + inp.get('stop_codons'))}, the codons.")

def alt_agrees(inp, res):
    return res["coding_codons"] + inp.get("stop_codons") == res["codons"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"codons {_fmt(res['codons'])}",
            f"coding codons {_fmt(res['coding_codons'])}",
            f"leftover bases {_fmt(res['leftover_bases'])}",
            f"stop fraction {_fmt(res['stop_fraction'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        bases = rng.randrange(30, 330)
        stops = rng.randrange(0, 10)
        if bases // 3 == 0:
            continue
        if stops / (bases // 3) > 0.05:
            over += 1
    return f"100 seeded sequences: {over} with a stop fraction above five hundredths and {100 - over} at or under it."

inputs = {'bases': 300, 'stop_codons': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

