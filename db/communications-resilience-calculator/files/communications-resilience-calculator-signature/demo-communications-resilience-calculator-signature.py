"""Demo program for the Communications Resilience Calculator Database (communications-resilience-calculator-signature).
Run: python3 demo-communications-resilience-calculator-signature.py
The calculator computes from the numbers given.
"""
# communications-resilience-calculator-signature record 1: What A Communications Resilience Calculator Is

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
    L = inp.get("links")
    F = inp.get("failed")
    R = inp.get("reroute")
    if not _is_whole(L) or L < 1 or L > 1000:
        return {"error": "The links must be a whole number from one to one thousand."}
    if not _is_whole(F) or F < 0 or F > 1000:
        return {"error": "The failed links must be a whole number from zero to one thousand."}
    if F > L:
        return {"error": "The failed links cannot exceed the links."}
    if not _is_num(R) or R < 0 or R > 1000:
        return {"error": "The reroute capacity must be a number from zero to one thousand."}
    av = _r5((L - F) / L * 100)
    rer = _r5(min(F, R))
    unrec = _r5(F - rer)
    res = _r5((L - unrec) / L * 100)
    return {"links": int(L), "failed": int(F), "reroute": R,
            "availability": av, "rerouted": rer,
            "unrecovered": unrec, "resilience": res}
def _inputs_phrase(inp):
    return f"a mesh of {_fmt(inp.get('links'))} links with {_fmt(inp.get('failed'))} failed and a reroute capacity of {_fmt(inp.get('reroute'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The availability is {_fmt(inp.get('links'))} minus {_fmt(inp.get('failed'))} over {_fmt(inp.get('links'))} times one hundred, which is {_fmt(res['availability'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The availability is {_fmt(inp.get('links'))} minus {_fmt(inp.get('failed'))} over {_fmt(inp.get('links'))} times one hundred, which is {_fmt(res['availability'])}." , f"The rerouted links are the smaller of {_fmt(inp.get('failed'))} and {_fmt(inp.get('reroute'))}, which is {_fmt(res['rerouted'])}." , f"The resilience is {_fmt(inp.get('links'))} minus {_fmt(res['unrecovered'])} over {_fmt(inp.get('links'))} times one hundred, which is {_fmt(res['resilience'])}." ]
def alt_line(inp, res):
    return f"Check the resilience the other way: the links minus the unrecovered over the links times one hundred is {_fmt(_r5((res['links'] - res['unrecovered']) / res['links'] * 100))}, which is the resilience." 
def alt_agrees(inp, res):
    return abs(res["resilience"] - (res["links"] - res["unrecovered"]) / res["links"] * 100) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"availability {_fmt(res['availability'])}", f"rerouted links {_fmt(res['rerouted'])}", f"unrecovered links {_fmt(res['unrecovered'])}", f"resilience {_fmt(res['resilience'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        L = rng.randrange(1, 1001)
        F = rng.randrange(0, L + 1)
        if (L - F) / L * 100 < 90:
            over += 1
    return f'100 seeded meshes: {over} with an availability under ninety and {100 - over} at or over it.'

inputs = {'links': 20, 'failed': 4, 'reroute': 3}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

