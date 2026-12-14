"""Demo program for the DNA Sequence Calculator Database (dna-sequence-calculator-signature).
Run: python3 demo-dna-sequence-calculator-signature.py
The calculator computes from the numbers given.
"""
# dna-sequence-calculator-signature record 1: What A DNA Sequence Calculator Is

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
    a = inp.get("count_a")
    c = inp.get("count_c")
    g = inp.get("count_g")
    t = inp.get("count_t")
    for key, val in (("count_a", a), ("count_c", c), ("count_g", g), ("count_t", t)):
        if not _is_whole(val) or val < 0 or val > 10000:
            return {"error": "Each base count must be a whole number from zero to ten thousand."}
    a, c, g, t = int(a), int(c), int(g), int(t)
    total = a + c + g + t
    if total == 0:
        return {"error": "The four counts must add to more than zero."}
    gc = c + g
    at = a + t
    return {"count_a": a, "count_c": c, "count_g": g, "count_t": t,
            "total": total, "gc_count": gc, "at_count": at,
            "gc_fraction": _r5(gc / total), "at_fraction": _r5(at / total)}

def _inputs_phrase(inp):
    return (f"Counts of {_fmt(inp.get('count_a'))} adenine, {_fmt(inp.get('count_c'))} cytosine, "
            f"{_fmt(inp.get('count_g'))} guanine, and {_fmt(inp.get('count_t'))} thymine")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The GC count is {_fmt(inp.get('count_c'))} plus {_fmt(inp.get('count_g'))}, "
            f"which is {_fmt(res['gc_count'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The total is {_fmt(inp.get('count_a'))} plus {_fmt(inp.get('count_c'))} plus {_fmt(inp.get('count_g'))} plus {_fmt(inp.get('count_t'))}, which is {_fmt(res['total'])}.",
            f"The GC count is {_fmt(inp.get('count_c'))} plus {_fmt(inp.get('count_g'))}, which is {_fmt(res['gc_count'])}.",
            f"The GC fraction is {_fmt(res['gc_count'])} over {_fmt(res['total'])}, which is {_fmt(res['gc_fraction'])}."]

def alt_line(inp, res):
    return (f"Work it the other way: the two fractions add to "
            f"{_fmt(res['gc_fraction'])} plus {_fmt(res['at_fraction'])}, "
            f"which is {_fmt(_r5(res['gc_fraction'] + res['at_fraction']))}, as they must.")

def alt_agrees(inp, res):
    return _r5(res["gc_fraction"] + res["at_fraction"]) == 1.0

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"total {_fmt(res['total'])}",
            f"GC count {_fmt(res['gc_count'])}",
            f"AT count {_fmt(res['at_count'])}",
            f"GC fraction {_fmt(res['gc_fraction'])}",
            f"AT fraction {_fmt(res['at_fraction'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(0, 50)
        c = rng.randrange(0, 50)
        g = rng.randrange(0, 50)
        t = rng.randrange(0, 50)
        if a + c + g + t == 0:
            continue
        if (c + g) / (a + c + g + t) > 0.5:
            over += 1
    return f"100 seeded sequences: {over} with a GC fraction above one half and {100 - over} at or under it."

inputs = {'count_a': 30, 'count_c': 20, 'count_g': 20, 'count_t': 30}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

