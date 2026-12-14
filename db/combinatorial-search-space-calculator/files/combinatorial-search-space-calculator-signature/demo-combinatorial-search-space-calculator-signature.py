"""Demo program for the Combinatorial Search Space Calculator Database (combinatorial-search-space-calculator-signature).
Run: python3 demo-combinatorial-search-space-calculator-signature.py
The calculator computes from the numbers given.
"""
# combinatorial-search-space-calculator-signature record 1: What A Combinatorial Search Space Calculator Is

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
    n = inp.get("n")
    k = inp.get("k")
    branches = inp.get("branches")
    depth = inp.get("depth")
    if not _is_whole(n) or n < 1 or n > 10:
        return {"error": "The set size must be a whole number from one to ten."}
    if not _is_whole(k) or k < 0 or k > 6:
        return {"error": "The chosen count must be a whole number from zero to six."}
    if not _is_whole(branches) or branches < 1 or branches > 10:
        return {"error": "The branch count must be a whole number from one to ten."}
    if not _is_whole(depth) or depth < 1 or depth > 10:
        return {"error": "The depth must be a whole number from one to ten."}
    combinations = _r5(math.comb(inp.get("n"), inp.get("k")))
    permutations = _r5(math.perm(inp.get("n"), inp.get("k")))
    power = _r5(inp.get("n") ** inp.get("k"))
    search_nodes = _r5(inp.get("branches") ** inp.get("depth"))
    return {"n": n, "k": k, "branches": branches, "depth": depth, "combinations": combinations, "permutations": permutations, "power": power, "search_nodes": search_nodes}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('n'))}, {_fmt(inp.get('k'))}, {_fmt(inp.get('branches'))}, and {_fmt(inp.get('depth'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The combinations is {_fmt(res['combinations'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The combinations are the ways to choose the chosen count from the set size, without order, which is {_fmt(res['combinations'])}." , f"The permutations are the ways to choose the chosen count from the set size, in order, which is {_fmt(res['permutations'])}." , f"The power is the set size raised to the chosen count, which is {_fmt(res['power'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the permutations over the combinations are {_fmt(_r5(res['permutations'] / res['combinations']))} which is the factorial of the chosen count." 
def alt_agrees(inp, res):
    return abs(_r5(res['permutations'] / res['combinations']) - math.factorial(inp.get('k'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"combinations {_fmt(res['combinations'])}", f"permutations {_fmt(res['permutations'])}", f"power {_fmt(res['power'])}", f"search nodes {_fmt(res['search_nodes'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'n': rng.randrange(1, 11), 'k': rng.randrange(0, 7), 'branches': rng.randrange(1, 11), 'depth': rng.randrange(1, 11)}
        res = calc_compute(vs)
        if "error" not in res and res["combinations"] > 6.0:
            over += 1
    return f'100 seeded sets: {over} have a combinations above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'n': 4, 'k': 2, 'branches': 2, 'depth': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

