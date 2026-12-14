"""Demo program for the Decision Diagram Calculator Database (decision-diagram-calculator-signature).
Run: python3 demo-decision-diagram-calculator-signature.py
The calculator computes from the numbers given.
"""
# decision-diagram-calculator-signature record 1: What A Decision Diagram Calculator Is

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
    vars = inp.get("vars")
    nodes = inp.get("nodes")
    paths = inp.get("paths")
    leaves = inp.get("leaves")
    if not _is_whole(vars) or vars < 1 or vars > 10:
        return {"error": "The variable count must be a whole number from one to ten."}
    if not _is_whole(nodes) or nodes < 1 or nodes > 100000:
        return {"error": "The node count must be a whole number from one to one hundred thousand."}
    if not _is_whole(paths) or paths < 1 or paths > 100000:
        return {"error": "The path count must be a whole number from one to one hundred thousand."}
    if not _is_whole(leaves) or leaves < 1 or leaves > 100000:
        return {"error": "The leaf count must be a whole number from one to one hundred thousand."}
    nodes_per_var = _r5(inp.get("nodes") / inp.get("vars") if inp.get("vars") > 0 else 0)
    paths_per_leaf = _r5(inp.get("paths") / inp.get("leaves") if inp.get("leaves") > 0 else 0)
    leaves_per_var = _r5(inp.get("leaves") / inp.get("vars") if inp.get("vars") > 0 else 0)
    nodes_per_path = _r5(inp.get("nodes") / inp.get("paths") if inp.get("paths") > 0 else 0)
    return {"vars": vars, "nodes": nodes, "paths": paths, "leaves": leaves, "nodes_per_var": nodes_per_var, "paths_per_leaf": paths_per_leaf, "leaves_per_var": leaves_per_var, "nodes_per_path": nodes_per_path}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('vars'))}, {_fmt(inp.get('nodes'))}, {_fmt(inp.get('paths'))}, and {_fmt(inp.get('leaves'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The nodes per variable is {_fmt(res['nodes_per_var'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The nodes per variable are the nodes over the variables, which is {_fmt(res['nodes_per_var'])}." , f"The paths per leaf are the paths over the leaves, which is {_fmt(res['paths_per_leaf'])}." , f"The leaves per variable are the leaves over the variables, which is {_fmt(res['leaves_per_var'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the nodes per variable times the variables gives {_fmt(_r5(res['nodes_per_var'] * (inp.get('vars'))))} which is the node count." 
def alt_agrees(inp, res):
    return abs(_r5(res['nodes_per_var'] * (inp.get('vars'))) - (inp.get('nodes'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"nodes per variable {_fmt(res['nodes_per_var'])}", f"paths per leaf {_fmt(res['paths_per_leaf'])}", f"leaves per variable {_fmt(res['leaves_per_var'])}", f"nodes per path {_fmt(res['nodes_per_path'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'vars': rng.randrange(1, 11), 'nodes': rng.randrange(1, 100001), 'paths': rng.randrange(1, 100001), 'leaves': rng.randrange(1, 100001)}
        res = calc_compute(vs)
        if "error" not in res and res["nodes_per_var"] > 10.0:
            over += 1
    return f'100 seeded sets: {over} have a nodes per variable above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'vars': 4, 'nodes': 40, 'paths': 16, 'leaves': 8}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

