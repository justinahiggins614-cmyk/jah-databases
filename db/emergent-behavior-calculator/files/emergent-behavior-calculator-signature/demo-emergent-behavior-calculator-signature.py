"""Demo program for the Emergent Behavior Calculator Database (emergent-behavior-calculator-signature).
Run: python3 demo-emergent-behavior-calculator-signature.py
The calculator computes from the numbers given.
"""
# emergent-behavior-calculator-signature record 1: What An Emergent Behavior Calculator Is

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
    s = inp.get("strength")
    k = inp.get("coupling")
    t = inp.get("time")
    if not _is_num(s) or s <= 0 or s > 1:
        return {"error": "The strength must be a number greater than zero and no more than one."}
    if not _is_whole(k) or k < 1 or k > 10:
        return {"error": "The coupling must be a whole number from one to ten."}
    if not _is_num(t) or t <= 0 or t > 100:
        return {"error": "The time must be a number greater than zero and no more than one hundred."}
    coh = _r5(s * k / (s * k + 1))
    order = _r5(1 - math.exp(-s * k * t / 10))
    ratio = _r5(order / coh)
    crit = _r5(s * k)
    return {"strength": s, "coupling": int(k), "time": t,
            "coherence": coh, "order": order,
            "ratio": ratio, "criticality": crit}
def _inputs_phrase(inp):
    return f"a pattern with a strength of {_fmt(inp.get('strength'))}, a coupling of {_fmt(inp.get('coupling'))}, and a time of {_fmt(inp.get('time'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The coherence is {_fmt(inp.get('strength'))} times {_fmt(inp.get('coupling'))} over that plus one, which is {_fmt(res['coherence'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The coherence is {_fmt(inp.get('strength'))} times {_fmt(inp.get('coupling'))} over that plus one, which is {_fmt(res['coherence'])}." , f"The order is one minus e to the minus {_fmt(inp.get('strength'))} times {_fmt(inp.get('coupling'))} times {_fmt(inp.get('time'))} over ten, which is {_fmt(res['order'])}." , f"The ratio is {_fmt(res['order'])} over {_fmt(res['coherence'])}, which is {_fmt(res['ratio'])}." ]
def alt_line(inp, res):
    return f"Check the criticality the other way: the strength times the coupling is {_fmt(_r5(res['strength'] * res['coupling']))}, which is the criticality." 
def alt_agrees(inp, res):
    return abs(res["criticality"] - res["strength"] * res["coupling"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"coherence {_fmt(res['coherence'])}", f"order {_fmt(res['order'])}", f"ratio {_fmt(res['ratio'])}", f"criticality {_fmt(res['criticality'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(10, 101) / 100
        k = rng.randrange(1, 11)
        if s * k / (s * k + 1) > 0.5:
            over += 1
    return f'100 seeded patterns: {over} with a coherence over one half and {100 - over} at or under it.'

inputs = {'strength': 0.5, 'coupling': 4, 'time': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

