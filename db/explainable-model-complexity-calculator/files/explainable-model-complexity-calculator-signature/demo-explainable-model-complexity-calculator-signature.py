"""Demo program for the Explainable Model Complexity Calculator Database (explainable-model-complexity-calculator-signature).
Run: python3 demo-explainable-model-complexity-calculator-signature.py
The calculator computes from the numbers given.
"""
# explainable-model-complexity-calculator-signature record 1: What An Explainable Model Complexity Calculator Is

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
    feats = inp.get("features")
    rules = inp.get("rules")
    depth = inp.get("depth")
    if not _is_whole(feats) or feats < 1 or feats > 10000:
        return {"error": "The features must be a whole number from one to ten thousand."}
    if not _is_whole(rules) or rules < 1 or rules > 10000:
        return {"error": "The rules must be a whole number from one to ten thousand."}
    if not _is_whole(depth) or depth < 1 or depth > 100:
        return {"error": "The depth must be a whole number from one to one hundred."}
    complexity = _r5(feats * rules / 100)
    rpf = _r5(rules / feats)
    depth_factor = _r5(depth * depth)
    nodes = _r5(feats * depth)
    return {"features": feats, "rules": rules, "depth": depth,
            "complexity": complexity, "rules_per_feature": rpf,
            "depth_factor": depth_factor, "nodes": nodes}
def _inputs_phrase(inp):
    return f"a model with {_fmt(inp.get('features'))} features, {_fmt(inp.get('rules'))} rules, and depth {_fmt(inp.get('depth'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The complexity is {_fmt(inp.get('features'))} times {_fmt(inp.get('rules'))} over one hundred, which is {_fmt(res['complexity'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The complexity is {_fmt(inp.get('features'))} times {_fmt(inp.get('rules'))} over one hundred, which is {_fmt(res['complexity'])}." , f"The rules per feature are {_fmt(inp.get('rules'))} over {_fmt(inp.get('features'))}, which is {_fmt(res['rules_per_feature'])}." , f"The depth factor is {_fmt(inp.get('depth'))} squared, which is {_fmt(res['depth_factor'])}." ]
def alt_line(inp, res):
    return f"Check the rules the other way: the complexity times one hundred over the features is {_fmt(_r5(res['complexity'] * 100 / res['features']))}, which is close to the rules." 
def alt_agrees(inp, res):
    return abs(res["rules"] - res["complexity"] * 100 / res["features"]) <= 0.001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"complexity {_fmt(res['complexity'])}", f"rules per feature {_fmt(res['rules_per_feature'])}", f"depth factor {_fmt(res['depth_factor'])}", f"nodes {_fmt(res['nodes'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"features": rng.randrange(1, 10001), "rules": rng.randrange(1, 10001), "depth": rng.randrange(1, 101)}
        res = calc_compute(inp)
        if res["complexity"] > 10000:
            over += 1
    return f'100 seeded explainable model complexity calculators: {over} over ten thousand in complexity and {100 - over} at or under ten thousand in complexity.'

inputs = {'features': 100, 'rules': 50, 'depth': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

