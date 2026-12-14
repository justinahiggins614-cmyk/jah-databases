"""Demo program for the Cascading Failure Calculator Database (cascading-failure-calculator-signature).
Run: python3 demo-cascading-failure-calculator-signature.py
The calculator computes from the numbers given.
"""
# cascading-failure-calculator-signature record 1: What A Cascading Failure Calculator Is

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
    F = inp.get("failures")
    p = inp.get("probability")
    if not _is_whole(n) or n < 1 or n > 10000:
        return {"error": "The nodes must be a whole number from one to ten thousand."}
    if not _is_whole(F) or F < 1 or F > 100:
        return {"error": "The failures must be a whole number from one to one hundred."}
    if not _is_num(p) or p <= 0 or p >= 1:
        return {"error": "The probability must be a number greater than zero and less than one."}
    casc = _r5(min(n, F / (1 - p)))
    pct = _r5(casc / n * 100)
    rem = _r5(n - casc)
    amp = _r5(1 / (1 - p))
    return {"nodes": int(n), "failures": int(F), "probability": p,
            "cascade": casc, "cascade_percent": pct,
            "remaining": rem, "amplification": amp}
def _inputs_phrase(inp):
    return f"a network of {_fmt(inp.get('nodes'))} nodes with {_fmt(inp.get('failures'))} failures and a probability of {_fmt(inp.get('probability'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The cascade is the smaller of {_fmt(inp.get('nodes'))} and {_fmt(inp.get('failures'))} over one minus {_fmt(inp.get('probability'))}, which is {_fmt(res['cascade'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The cascade is the smaller of {_fmt(inp.get('nodes'))} and {_fmt(inp.get('failures'))} over one minus {_fmt(inp.get('probability'))}, which is {_fmt(res['cascade'])}." , f"The percent is {_fmt(res['cascade'])} over {_fmt(inp.get('nodes'))} times one hundred, which is {_fmt(res['cascade_percent'])}." , f"The remaining nodes are {_fmt(inp.get('nodes'))} minus {_fmt(res['cascade'])}, which is {_fmt(res['remaining'])}." ]
def alt_line(inp, res):
    return f"Check the remaining nodes the other way: the nodes minus the cascade is {_fmt(_r5(res['nodes'] - res['cascade']))}, which is the remaining nodes." 
def alt_agrees(inp, res):
    return abs(res["remaining"] - (res["nodes"] - res["cascade"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"cascade {_fmt(res['cascade'])}", f"cascade percent {_fmt(res['cascade_percent'])}", f"remaining nodes {_fmt(res['remaining'])}", f"amplification {_fmt(res['amplification'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        F = rng.randrange(1, 101)
        p = rng.randrange(10, 100) / 100
        if F / (1 - p) > 10:
            over += 1
    return f'100 seeded networks: {over} with a cascade over ten and {100 - over} at or under it.'

inputs = {'nodes': 100, 'failures': 4, 'probability': 0.4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

