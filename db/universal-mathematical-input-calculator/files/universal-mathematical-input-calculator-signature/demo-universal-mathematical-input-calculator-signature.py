"""Demo program for the Universal Mathematical Input Calculator Database (universal-mathematical-input-calculator-signature).
Run: python3 demo-universal-mathematical-input-calculator-signature.py
The calculator computes from the numbers given.
"""
# universal-mathematical-input-calculator-signature record 1: What An Universal Mathematical Input Calculator Is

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
    e = inp.get("expressions")
    s = inp.get("symbols_per_expression")
    o = inp.get("operators")
    if not _is_whole(e) or e < 1 or e > 100:
        return {"error": "The expressions must be a whole number from one to one hundred."}
    if not _is_whole(s) or s < 1 or s > 50:
        return {"error": "The symbols per expression must be a whole number from one to fifty."}
    if not _is_whole(o) or o < 0 or o > 500:
        return {"error": "The operators must be a whole number from zero to five hundred."}
    e = int(e)
    s = int(s)
    o = int(o)
    total = e * s
    return {"expressions": e, "symbols_per_expression": s, "operators": o,
            "total_symbols": total,
            "operators_per_expression": _r5(o / e),
            "symbol_ratio": _r5(o / total),
            "parse_nodes": total + o}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('expressions'))} expressions with "
            f"{_fmt(inp.get('symbols_per_expression'))} symbols each and {_fmt(inp.get('operators'))} operators")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The total symbols are {_fmt(inp.get('expressions'))} times "
            f"{_fmt(inp.get('symbols_per_expression'))}, which is {_fmt(res['total_symbols'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The total symbols are {_fmt(inp.get('expressions'))} times {_fmt(inp.get('symbols_per_expression'))}, which is {_fmt(res['total_symbols'])}.",
            f"The operators per expression are {_fmt(inp.get('operators'))} over {_fmt(inp.get('expressions'))}, which is {_fmt(res['operators_per_expression'])}.",
            f"The parse nodes are {_fmt(res['total_symbols'])} plus {_fmt(inp.get('operators'))}, which is {_fmt(res['parse_nodes'])}."]

def alt_line(inp, res):
    return (f"Take them away: the parse nodes minus the total symbols are "
            f"{_fmt(res['parse_nodes'])} minus {_fmt(res['total_symbols'])}, which is "
            f"{_fmt(res['parse_nodes'] - res['total_symbols'])}, the operators.")

def alt_agrees(inp, res):
    return res["parse_nodes"] - res["total_symbols"] == int(inp.get("operators"))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"total symbols {_fmt(res['total_symbols'])}",
            f"operators per expression {_fmt(res['operators_per_expression'])}",
            f"symbol ratio {_fmt(res['symbol_ratio'])}",
            f"parse nodes {_fmt(res['parse_nodes'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        e = rng.randrange(1, 21)
        s = rng.randrange(1, 11)
        o = rng.randrange(0, 101)
        if e * s > 50:
            over += 1
    return f"100 seeded inputs: {over} with more than fifty total symbols and {100 - over} at or under it."

inputs = {'expressions': 10, 'symbols_per_expression': 8, 'operators': 40}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

