"""Demo program for the Algorithmic Differentiation Calculator Database (algorithmic-differentiation-calculator-signature).
Run: python3 demo-algorithmic-differentiation-calculator-signature.py
The calculator computes from the numbers given.
"""
# algorithmic-differentiation-calculator-signature record 1: What An Algorithmic Differentiation Calculator Is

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
    operations = inp.get("operations")
    variables = inp.get("variables")
    passes = inp.get("passes")
    checkpoints = inp.get("checkpoints")
    if not _is_whole(operations) or operations < 1 or operations > 100000:
        return {"error": "The operation count must be a whole number from one to one hundred thousand."}
    if not _is_whole(variables) or variables < 1 or variables > 1000:
        return {"error": "The variable count must be a whole number from one to one thousand."}
    if not _is_whole(passes) or passes < 1 or passes > 100:
        return {"error": "The pass count must be a whole number from one to one hundred."}
    if not _is_whole(checkpoints) or checkpoints < 1 or checkpoints > 1000:
        return {"error": "The checkpoint count must be a whole number from one to one thousand."}
    ops_per_var = _r5(inp.get("operations") / inp.get("variables") if inp.get("variables") > 0 else 0)
    ops_per_pass = _r5(inp.get("operations") / inp.get("passes") if inp.get("passes") > 0 else 0)
    total_ops = _r5(inp.get("operations") * inp.get("passes"))
    checkpoints_per_pass = _r5(inp.get("checkpoints") / inp.get("passes") if inp.get("passes") > 0 else 0)
    return {"operations": operations, "variables": variables, "passes": passes, "checkpoints": checkpoints, "ops_per_var": ops_per_var, "ops_per_pass": ops_per_pass, "total_ops": total_ops, "checkpoints_per_pass": checkpoints_per_pass}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('operations'))}, {_fmt(inp.get('variables'))}, {_fmt(inp.get('passes'))}, and {_fmt(inp.get('checkpoints'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The operations per variable is {_fmt(res['ops_per_var'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The operations per variable are the operations over the variables, which is {_fmt(res['ops_per_var'])}." , f"The operations per pass are the operations over the passes, which is {_fmt(res['ops_per_pass'])}." , f"The total operations are the operations times the passes, which is {_fmt(res['total_ops'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the operations per variable times the variables gives {_fmt(_r5(res['ops_per_var'] * (inp.get('variables'))))} which is the operation count." 
def alt_agrees(inp, res):
    return abs(_r5(res['ops_per_var'] * (inp.get('variables'))) - (inp.get('operations'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"operations per variable {_fmt(res['ops_per_var'])}", f"operations per pass {_fmt(res['ops_per_pass'])}", f"total operations {_fmt(res['total_ops'])}", f"checkpoints per pass {_fmt(res['checkpoints_per_pass'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'operations': rng.randrange(1, 100001), 'variables': rng.randrange(1, 1001), 'passes': rng.randrange(1, 101), 'checkpoints': rng.randrange(1, 1001)}
        res = calc_compute(vs)
        if "error" not in res and res["ops_per_var"] > 100.0:
            over += 1
    return f'100 seeded sets: {over} have a operations per variable above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'operations': 1000, 'variables': 10, 'passes': 4, 'checkpoints': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

