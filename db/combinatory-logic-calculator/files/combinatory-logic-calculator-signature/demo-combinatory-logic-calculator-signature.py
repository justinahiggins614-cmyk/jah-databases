"""Demo program for the Combinatory Logic Calculator Database (combinatory-logic-calculator-signature).
Run: python3 demo-combinatory-logic-calculator-signature.py
The calculator computes from the numbers given.
"""
# combinatory-logic-calculator-signature record 1: What A Combinatory Logic Calculator Is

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
    combinators = inp.get("combinators")
    arguments = inp.get("arguments")
    reduction_steps = inp.get("reduction_steps")
    base_terms = inp.get("base_terms")
    if not _is_whole(combinators) or combinators < 1 or combinators > 1000:
        return {"error": "The combinators must be a whole number from one to one thousand."}
    if not _is_whole(arguments) or arguments < 1 or arguments > 100000:
        return {"error": "The arguments must be a whole number from one to one hundred thousand."}
    if not _is_whole(reduction_steps) or reduction_steps < 1 or reduction_steps > 100000:
        return {"error": "The reduction steps must be a whole number from one to one hundred thousand."}
    if not _is_whole(base_terms) or base_terms < 1 or base_terms > 10000:
        return {"error": "The base terms must be a whole number from one to ten thousand."}
    total = combinators + arguments + base_terms
    red = min(reduction_steps, combinators)
    remaining = combinators - red
    rate = _r5(red / reduction_steps * 100)
    return {"combinators": int(combinators), "arguments": int(arguments), "reduction_steps": int(reduction_steps), "base_terms": int(base_terms),
            "total_terms": total, "reductions": red, "remaining_combinators": remaining, "reduction_rate_pct": rate}
def _inputs_phrase(inp):
    return f"a combinatory logic calculator of {_fmt(inp.get('combinators'))} combinators, {_fmt(inp.get('arguments'))} arguments, {_fmt(inp.get('reduction_steps'))} reduction steps, and {_fmt(inp.get('base_terms'))} base terms"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total terms is the combinators plus the arguments plus the base terms, which is {_fmt(res['total_terms'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total terms is the combinators plus the arguments plus the base terms, which is {_fmt(res['total_terms'])}.", f"The reductions is the smaller of the reduction steps and the combinators, which is {_fmt(res['reductions'])}.", f"The remaining combinators is the combinators minus the reductions, which is {_fmt(res['remaining_combinators'])}."]
def alt_line(inp, res):
    return f"Check the total terms the other way: the reductions plus the remaining combinators plus the arguments plus the base terms is {_fmt(res['reductions'] + res['remaining_combinators'] + res['arguments'] + res['base_terms'])}, which is the total terms."
def alt_agrees(inp, res):
    return res["total_terms"] == res["reductions"] + res["remaining_combinators"] + res["arguments"] + res["base_terms"]
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total terms {_fmt(res['total_terms'])}", f"reductions {_fmt(res['reductions'])}", f"remaining combinators {_fmt(res['remaining_combinators'])}", f"reduction rate {_fmt(res['reduction_rate_pct'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        c = rng.randrange(1, 1001)
        a = rng.randrange(1, 100001)
        b = rng.randrange(1, 10001)
        if c + a + b > 1000:
            over += 1
    return f'100 seeded combinatory terms: {over} with over one thousand total terms and {100 - over} at or under it.'

inputs = {'combinators': 6, 'arguments': 4, 'reduction_steps': 6, 'base_terms': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

