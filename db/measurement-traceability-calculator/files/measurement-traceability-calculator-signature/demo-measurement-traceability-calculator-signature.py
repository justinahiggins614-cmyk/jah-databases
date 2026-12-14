"""Demo program for the Measurement Traceability Calculator Database (measurement-traceability-calculator-signature).
Run: python3 demo-measurement-traceability-calculator-signature.py
The calculator computes from the numbers given.
"""
# measurement-traceability-calculator-signature record 1: What A Measurement Traceability Calculator Is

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
    u = inp.get("link_uncertainty")
    n = inp.get("links")
    k = inp.get("coverage_factor")
    if not _is_num(u) or u <= 0 or u > 10:
        return {"error": "The link uncertainty must be a number greater than zero and no more than ten."}
    if not _is_whole(n) or n < 1 or n > 100:
        return {"error": "The links must be a whole number from one to one hundred."}
    if not _is_num(k) or k <= 0 or k > 10:
        return {"error": "The coverage factor must be a number greater than zero and no more than ten."}
    combined = _r5(u * math.sqrt(n))
    expanded = _r5(combined * k)
    index = _r5(1 / combined)
    total = _r5(u * n)
    return {"link_uncertainty": u, "links": int(n), "coverage_factor": k,
            "combined_uncertainty": combined, "expanded_uncertainty": expanded,
            "traceability_index": index, "total_chain_uncertainty": total}
def _inputs_phrase(inp):
    return f"a chain of {_fmt(inp.get('links'))} links with {_fmt(inp.get('link_uncertainty'))} percent per link and a coverage factor of {_fmt(inp.get('coverage_factor'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The combined uncertainty is {_fmt(inp.get('link_uncertainty'))} times the root of {_fmt(inp.get('links'))}, which is {_fmt(res['combined_uncertainty'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The combined uncertainty is {_fmt(inp.get('link_uncertainty'))} times the root of {_fmt(inp.get('links'))}, which is {_fmt(res['combined_uncertainty'])}." , f"The expanded uncertainty is {_fmt(res['combined_uncertainty'])} times {_fmt(inp.get('coverage_factor'))}, which is {_fmt(res['expanded_uncertainty'])}." , f"The total chain uncertainty is {_fmt(inp.get('link_uncertainty'))} times {_fmt(inp.get('links'))}, which is {_fmt(res['total_chain_uncertainty'])}." ]
def alt_line(inp, res):
    return f"Check the traceability index the other way: one over the combined uncertainty is {_fmt(_r5(1 / res['combined_uncertainty']))}, which is the traceability index." 
def alt_agrees(inp, res):
    return abs(res["traceability_index"] - 1 / res["combined_uncertainty"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"combined uncertainty {_fmt(res['combined_uncertainty'])}", f"expanded uncertainty {_fmt(res['expanded_uncertainty'])}", f"traceability index {_fmt(res['traceability_index'])}", f"total chain uncertainty {_fmt(res['total_chain_uncertainty'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        u = rng.randrange(1, 1001) / 100
        n = rng.randrange(1, 101)
        if u * math.sqrt(n) > 2:
            over += 1
    return f'100 seeded chains: {over} with a combined uncertainty over two and {100 - over} at or under it.'

inputs = {'link_uncertainty': 0.5, 'links': 4, 'coverage_factor': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

