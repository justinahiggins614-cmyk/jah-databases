"""Demo program for the Infrastructure Resilience Calculator Database (infrastructure-resilience-calculator-signature).
Run: python3 demo-infrastructure-resilience-calculator-signature.py
The calculator computes from the numbers given.
"""
# infrastructure-resilience-calculator-signature record 1: What An Infrastructure Resilience Calculator Is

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
    n = inp.get("nodes")
    H = inp.get("hardened")
    B = inp.get("backed_up")
    if not _is_whole(n) or n < 1 or n > 10000:
        return {"error": "The nodes must be a whole number from one to ten thousand."}
    if not _is_whole(H) or H < 0 or H > 10000:
        return {"error": "The hardened nodes must be a whole number from zero to ten thousand."}
    if H > n:
        return {"error": "The hardened nodes cannot exceed the nodes."}
    if not _is_whole(B) or B < 0 or B > 10000:
        return {"error": "The backed-up nodes must be a whole number from zero to ten thousand."}
    if B > n:
        return {"error": "The backed-up nodes cannot exceed the nodes."}
    hard = _r5(H / n * 100)
    back = _r5(B / n * 100)
    res = _r5((H + B) / (2 * n) * 100)
    vuln = _r5(100 - res)
    return {"nodes": int(n), "hardened": int(H), "backed_up": int(B),
            "hardening": hard, "backup": back,
            "resilience": res, "vulnerability": vuln}
def _inputs_phrase(inp):
    return f"a network of {_fmt(inp.get('nodes'))} nodes with {_fmt(inp.get('hardened'))} hardened and {_fmt(inp.get('backed_up'))} backed up" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The hardening is {_fmt(inp.get('hardened'))} over {_fmt(inp.get('nodes'))} times one hundred, which is {_fmt(res['hardening'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The hardening is {_fmt(inp.get('hardened'))} over {_fmt(inp.get('nodes'))} times one hundred, which is {_fmt(res['hardening'])}." , f"The backup is {_fmt(inp.get('backed_up'))} over {_fmt(inp.get('nodes'))} times one hundred, which is {_fmt(res['backup'])}." , f"The resilience is {_fmt(inp.get('hardened'))} plus {_fmt(inp.get('backed_up'))} over twice {_fmt(inp.get('nodes'))} times one hundred, which is {_fmt(res['resilience'])}." ]
def alt_line(inp, res):
    return f"Check the vulnerability the other way: one hundred minus the resilience is {_fmt(_r5(100 - res['resilience']))}, which is the vulnerability." 
def alt_agrees(inp, res):
    return abs(res["vulnerability"] - (100 - res["resilience"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"hardening {_fmt(res['hardening'])}", f"backup {_fmt(res['backup'])}", f"resilience {_fmt(res['resilience'])}", f"vulnerability {_fmt(res['vulnerability'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(1, 10001)
        H = rng.randrange(0, n + 1)
        if H / n * 100 > 50:
            over += 1
    return f'100 seeded networks: {over} with a hardening over fifty and {100 - over} at or under it.'

inputs = {'nodes': 100, 'hardened': 40, 'backed_up': 30}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

