"""Demo program for the Reaction Selectivity Calculator Database (reaction-selectivity-calculator-signature).
Run: python3 demo-reaction-selectivity-calculator-signature.py
The calculator computes from the numbers given.
"""
# reaction-selectivity-calculator-signature record 1: What A Reaction Selectivity Calculator Is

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
    n0 = inp.get("initial_moles")
    nr = inp.get("reacted_moles")
    nd = inp.get("desired_moles")
    if not _is_num(n0) or n0 < 0.1 or n0 > 100:
        return {"error": "The initial moles must be a number from one tenth to one hundred."}
    if not _is_num(nr) or nr < 0.01 or nr > 100:
        return {"error": "The reacted moles must be a number from one hundredth to one hundred."}
    if not _is_num(nd) or nd < 0.01 or nd > 100:
        return {"error": "The desired moles must be a number from one hundredth to one hundred."}
    if nr > n0:
        return {"error": "The reacted moles must not exceed the initial moles."}
    if nd > nr:
        return {"error": "The desired moles must not exceed the reacted moles."}
    X = _r5(nr / n0)
    S = _r5(nd / nr)
    Y = _r5(X * S)
    undes = _r5(nr - nd)
    return {"initial_moles": n0, "reacted_moles": nr, "desired_moles": nd,
            "conversion": X, "selectivity": S, "yield": Y,
            "undesired_moles": undes}
def _inputs_phrase(inp):
    return f"{_fmt(inp.get('initial_moles'))} initial moles, {_fmt(inp.get('reacted_moles'))} reacted moles, and {_fmt(inp.get('desired_moles'))} desired moles" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The conversion is {_fmt(res['conversion'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The conversion is the reacted moles over the initial moles, which is {_fmt(res['conversion'])}." , f"The selectivity is the desired moles over the reacted moles, which is {_fmt(res['selectivity'])}." , f"The yield is {_fmt(res['yield'])}, and the undesired moles are {_fmt(res['undesired_moles'])}." ]
def alt_line(inp, res):
    return f"Check the yield the other way: the conversion times the selectivity is {_fmt(_r5(res['conversion'] * res['selectivity']))}, which is the yield." 
def alt_agrees(inp, res):
    return abs(res["yield"] - res["conversion"] * res["selectivity"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"conversion {_fmt(res['conversion'])}", f"selectivity {_fmt(res['selectivity'])}", f"yield {_fmt(res['yield'])}", f"undesired moles {_fmt(res['undesired_moles'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n0 = rng.randrange(1, 1001) / 10
        nr = rng.randrange(1, 1001) / 10
        nd = rng.randrange(1, 1001) / 10
        if nr > n0 or nd > nr:
            continue
        if nr / n0 * (nd / nr) > 0.5:
            over += 1
    return f'100 seeded reactions: {over} yield more than half the feed as desired product and {100 - over} yield less.'

inputs = {'initial_moles': 40, 'reacted_moles': 32, 'desired_moles': 24}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

