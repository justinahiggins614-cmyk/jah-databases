"""Demo program for the Distributed Autonomy Calculator Database (distributed-autonomy-calculator-signature).
Run: python3 demo-distributed-autonomy-calculator-signature.py
The calculator computes from the numbers given.
"""
# distributed-autonomy-calculator-signature record 1: What A Distributed Autonomy Calculator Is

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
    n = inp.get("agents")
    L = inp.get("links")
    F = inp.get("failures")
    if not _is_whole(n) or n < 2 or n > 100:
        return {"error": "The agents must be a whole number from two to one hundred."}
    if not _is_whole(L) or L < 0 or L > 1000:
        return {"error": "The links must be a whole number from zero to one thousand."}
    if not _is_whole(F) or F < 0 or F > n:
        return {"error": "The failures must be a whole number from zero to the agents."}
    pairs = n * (n - 1) / 2
    conn = _r5(L / pairs)
    aut = _r5(1 - F / n)
    red = _r5(L / n)
    res = _r5(conn * aut)
    return {"agents": int(n), "links": int(L), "failures": int(F),
            "connectivity": conn, "autonomy": aut,
            "redundancy": red, "resilience": res}
def _inputs_phrase(inp):
    return f"a fleet of {_fmt(inp.get('agents'))} agents with {_fmt(inp.get('links'))} links and {_fmt(inp.get('failures'))} failures" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The connectivity is {_fmt(inp.get('links'))} over {_fmt(_r5(inp.get('agents') * (inp.get('agents') - 1) / 2))} pairs, which is {_fmt(res['connectivity'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The connectivity is {_fmt(inp.get('links'))} over {_fmt(_r5(inp.get('agents') * (inp.get('agents') - 1) / 2))} pairs, which is {_fmt(res['connectivity'])}." , f"The autonomy is one minus {_fmt(inp.get('failures'))} over {_fmt(inp.get('agents'))}, which is {_fmt(res['autonomy'])}." , f"The redundancy is {_fmt(inp.get('links'))} over {_fmt(inp.get('agents'))}, which is {_fmt(res['redundancy'])}." ]
def alt_line(inp, res):
    return f"Check the resilience the other way: the connectivity times the autonomy is {_fmt(_r5(res['connectivity'] * res['autonomy']))}, which is the resilience." 
def alt_agrees(inp, res):
    return abs(res["resilience"] - res["connectivity"] * res["autonomy"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"connectivity {_fmt(res['connectivity'])}", f"autonomy {_fmt(res['autonomy'])}", f"redundancy {_fmt(res['redundancy'])}", f"resilience {_fmt(res['resilience'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(2, 101)
        L = rng.randrange(0, 1001)
        if L / (n * (n - 1) / 2) > 0.5:
            over += 1
    return f'100 seeded fleets: {over} with a connectivity over one half and {100 - over} at or under it.'

inputs = {'agents': 10, 'links': 20, 'failures': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

