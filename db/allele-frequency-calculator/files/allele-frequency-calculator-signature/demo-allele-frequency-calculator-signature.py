"""Demo program for the Allele Frequency Calculator Database (allele-frequency-calculator-signature).
Run: python3 demo-allele-frequency-calculator-signature.py
The calculator computes from the numbers given.
"""
# allele-frequency-calculator-signature record 1: What An Allele Frequency Calculator Is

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
    aa = inp.get("count_AA")
    ab = inp.get("count_Aa")
    bb = inp.get("count_aa")
    for key, val in (("count_AA", aa), ("count_Aa", ab), ("count_aa", bb)):
        if not _is_whole(val) or val < 0 or val > 10000:
            return {"error": "Each allele count must be a whole number from zero to ten thousand."}
    aa, ab, bb = int(aa), int(ab), int(bb)
    total = aa + ab + bb
    if total == 0:
        return {"error": "The three counts must add to more than zero."}
    a_count = 2 * aa + ab
    b_count = 2 * bb + ab
    return {"count_AA": aa, "count_Aa": ab, "count_aa": bb, "total": total,
            "allele_a_count": a_count, "allele_b_count": b_count,
            "frequency_a": _r5(a_count / (2 * total)),
            "frequency_b": _r5(b_count / (2 * total))}

def _inputs_phrase(inp):
    return (f"Counts of {_fmt(inp.get('count_AA'))}, {_fmt(inp.get('count_Aa'))}, "
            f"and {_fmt(inp.get('count_aa'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The frequency of A is twice {_fmt(inp.get('count_AA'))} plus "
            f"{_fmt(inp.get('count_Aa'))}, over twice {_fmt(res['total'])}, "
            f"which is {_fmt(res['frequency_a'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The total is {_fmt(inp.get('count_AA'))} plus {_fmt(inp.get('count_Aa'))} plus {_fmt(inp.get('count_aa'))}, which is {_fmt(res['total'])}.",
            f"The A alleles number twice {_fmt(inp.get('count_AA'))} plus {_fmt(inp.get('count_Aa'))}, which is {_fmt(res['allele_a_count'])}.",
            f"The frequency of A is {_fmt(res['allele_a_count'])} over twice {_fmt(res['total'])}, which is {_fmt(res['frequency_a'])}."]

def alt_line(inp, res):
    return (f"Work it the other way: the two frequencies add to "
            f"{_fmt(res['frequency_a'])} plus {_fmt(res['frequency_b'])}, "
            f"which is {_fmt(_r5(res['frequency_a'] + res['frequency_b']))}, as they must.")

def alt_agrees(inp, res):
    return _r5(res["frequency_a"] + res["frequency_b"]) == 1.0

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"total {_fmt(res['total'])}",
            f"A alleles {_fmt(res['allele_a_count'])}",
            f"B alleles {_fmt(res['allele_b_count'])}",
            f"frequency of A {_fmt(res['frequency_a'])}",
            f"frequency of B {_fmt(res['frequency_b'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        aa = rng.randrange(0, 50)
        ab = rng.randrange(0, 50)
        bb = rng.randrange(0, 50)
        if aa + ab + bb == 0:
            continue
        if (2 * aa + ab) / (2 * (aa + ab + bb)) > 0.5:
            over += 1
    return f"100 seeded counts: {over} with the frequency of A above one half and {100 - over} at or under it."

inputs = {'count_AA': 30, 'count_Aa': 40, 'count_aa': 30}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

