"""Demo program for the Computability Calculator Database (computability-calculator-signature).
Run: python3 demo-computability-calculator-signature.py
The calculator computes from the numbers given.
"""
# computability-calculator-signature record 1: What A Computability Calculator Is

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
    functions = inp.get("functions")
    inputs_tested = inp.get("inputs_tested")
    computed = inp.get("computed")
    partial = inp.get("partial")
    if not _is_whole(functions) or functions < 1 or functions > 100000:
        return {"error": "The functions must be a whole number from one to one hundred thousand."}
    if not _is_whole(inputs_tested) or inputs_tested < 1 or inputs_tested > 1000000:
        return {"error": "The inputs tested must be a whole number from one to one million."}
    if not _is_whole(computed) or computed < 0 or computed > 100000:
        return {"error": "The computed must be a whole number from zero to one hundred thousand."}
    if not _is_whole(partial) or partial < 0 or partial > 100000:
        return {"error": "The partial must be a whole number from zero to one hundred thousand."}
    if computed + partial > functions:
        return {"error": "The computed plus the partial must be no more than the functions."}
    comp_pct = _r5(computed / functions * 100)
    part_pct = _r5(partial / functions * 100)
    uncomputed = functions - computed - partial
    tests_each = _r5(inputs_tested / functions)
    return {"functions": int(functions), "inputs_tested": int(inputs_tested), "computed": int(computed), "partial": int(partial),
            "computable_pct": comp_pct, "partial_pct": part_pct, "uncomputed": uncomputed, "tests_per_function": tests_each}
def _inputs_phrase(inp):
    return f"a computability calculator of {_fmt(inp.get('functions'))} functions, {_fmt(inp.get('inputs_tested'))} inputs tested, {_fmt(inp.get('computed'))} computed, and {_fmt(inp.get('partial'))} partial"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The computable percent is the computed over the functions times one hundred, which is {_fmt(res['computable_pct'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The computable percent is the computed over the functions times one hundred, which is {_fmt(res['computable_pct'])}.", f"The partial percent is the partial over the functions times one hundred, which is {_fmt(res['partial_pct'])}.", f"The uncomputed is the functions minus the computed minus the partial, which is {_fmt(res['uncomputed'])}."]
def alt_line(inp, res):
    return f"Check the computable percent the other way: one hundred minus the partial percent minus the uncomputed over the functions times one hundred is {_fmt(_r5(100 - res['partial_pct'] - res['uncomputed'] / res['functions'] * 100))}, which is the computable percent."
def alt_agrees(inp, res):
    return abs(res["computable_pct"] - (100 - res["partial_pct"] - res["uncomputed"] / res["functions"] * 100)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"computable percent {_fmt(res['computable_pct'])}", f"partial percent {_fmt(res['partial_pct'])}", f"uncomputed {_fmt(res['uncomputed'])}", f"tests each function {_fmt(res['tests_per_function'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        f = rng.randrange(1, 100001)
        c = rng.randrange(0, f + 1)
        if c / f * 100 > 90:
            over += 1
    return f'100 seeded computability batches: {over} with a computable percent over ninety and {100 - over} at or under it.'

inputs = {'functions': 100, 'inputs_tested': 1000, 'computed': 80, 'partial': 16}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

