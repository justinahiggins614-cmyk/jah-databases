"""Demo program for the Grammar Complexity Calculator Database (grammar-complexity-calculator-signature).
Run: python3 demo-grammar-complexity-calculator-signature.py
The calculator computes from the numbers given.
"""
# grammar-complexity-calculator-signature record 1: What A Grammar Complexity Calculator Is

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
    rules = inp.get("rules")
    symbols = inp.get("symbols")
    depth = inp.get("depth")
    alternatives = inp.get("alternatives")
    if not _is_whole(rules) or rules < 1 or rules > 10000:
        return {"error": "The rules must be a whole number from one to ten thousand."}
    if not _is_whole(symbols) or symbols < 1 or symbols > 1000:
        return {"error": "The symbols must be a whole number from one to one thousand."}
    if not _is_whole(depth) or depth < 1 or depth > 10:
        return {"error": "The depth must be a whole number from one to ten."}
    if not _is_whole(alternatives) or alternatives < 1 or alternatives > 10:
        return {"error": "The alternatives must be a whole number from one to ten."}
    size = rules * symbols
    branching = _r5(alternatives ** depth)
    complexity = rules * depth
    paths = alternatives * depth
    return {"rules": int(rules), "symbols": int(symbols), "depth": int(depth), "alternatives": int(alternatives),
            "total_size": size, "branching": branching, "complexity": complexity, "parse_paths": paths}
def _inputs_phrase(inp):
    return f"a grammar complexity calculator of {_fmt(inp.get('rules'))} rules, {_fmt(inp.get('symbols'))} symbols, {_fmt(inp.get('depth'))} levels of depth, and {_fmt(inp.get('alternatives'))} alternatives"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total size is the rules times the symbols, which is {_fmt(res['total_size'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total size is the rules times the symbols, which is {_fmt(res['total_size'])}.", f"The branching is the alternatives raised to the depth, which is {_fmt(res['branching'])}.", f"The complexity is the rules times the depth, which is {_fmt(res['complexity'])}."]
def alt_line(inp, res):
    return f"Check the complexity the other way: the total size over the symbols times the depth is {_fmt(_r5(res['total_size'] / res['symbols'] * res['depth']))}, which is the complexity."
def alt_agrees(inp, res):
    return abs(res["complexity"] - res["total_size"] / res["symbols"] * res["depth"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total size {_fmt(res['total_size'])}", f"branching {_fmt(res['branching'])}", f"complexity {_fmt(res['complexity'])}", f"parse paths {_fmt(res['parse_paths'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(1, 11)
        d = rng.randrange(1, 11)
        if a ** d > 1000:
            over += 1
    return f'100 seeded grammars: {over} with a branching over one thousand and {100 - over} at or under it.'

inputs = {'rules': 10, 'symbols': 6, 'depth': 4, 'alternatives': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

