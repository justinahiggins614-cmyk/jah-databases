"""Demo program for the Cross-Disciplinary Equation Discovery Engine Database (cross-disciplinary-equation-discovery-engine-signature).
Run: python3 demo-cross-disciplinary-equation-discovery-engine-signature.py
The calculator computes from the numbers given.
"""
# cross-disciplinary-equation-discovery-engine-signature record 1: What A Cross-Disciplinary Equation Discovery Engine Is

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
    fields = inp.get("fields")
    equations = inp.get("equations")
    links = inp.get("links")
    discoveries = inp.get("discoveries")
    if not _is_whole(fields) or fields < 1 or fields > 100:
        return {"error": "The field count must be a whole number from one to one hundred."}
    if not _is_whole(equations) or equations < 1 or equations > 100000:
        return {"error": "The equation count must be a whole number from one to one hundred thousand."}
    if not _is_whole(links) or links < 0 or links > 100000:
        return {"error": "The link count must be a whole number from zero to one hundred thousand."}
    if not _is_whole(discoveries) or discoveries < 0 or discoveries > 10000:
        return {"error": "The discovery count must be a whole number from zero to ten thousand."}
    equations_per_field = _r5(inp.get("equations") / inp.get("fields") if inp.get("fields") > 0 else 0)
    links_per_field = _r5(inp.get("links") / inp.get("fields") if inp.get("fields") > 0 else 0)
    discovery_rate = _r5(inp.get("discoveries") / inp.get("equations") * 100 if inp.get("equations") > 0 else 0)
    total_connections = _r5(inp.get("equations") + inp.get("links"))
    return {"fields": fields, "equations": equations, "links": links, "discoveries": discoveries, "equations_per_field": equations_per_field, "links_per_field": links_per_field, "discovery_rate": discovery_rate, "total_connections": total_connections}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('fields'))}, {_fmt(inp.get('equations'))}, {_fmt(inp.get('links'))}, and {_fmt(inp.get('discoveries'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The equations per field is {_fmt(res['equations_per_field'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The equations per field are the equations over the fields, which is {_fmt(res['equations_per_field'])}." , f"The links per field are the links over the fields, which is {_fmt(res['links_per_field'])}." , f"The discovery rate is the discoveries over the equations, times one hundred, which is {_fmt(res['discovery_rate'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the equations per field times the fields gives {_fmt(_r5(res['equations_per_field'] * (inp.get('fields'))))} which is the equation count." 
def alt_agrees(inp, res):
    return abs(_r5(res['equations_per_field'] * (inp.get('fields'))) - (inp.get('equations'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"equations per field {_fmt(res['equations_per_field'])}", f"links per field {_fmt(res['links_per_field'])}", f"discovery rate {_fmt(res['discovery_rate'])}", f"total connections {_fmt(res['total_connections'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'fields': rng.randrange(1, 101), 'equations': rng.randrange(1, 100001), 'links': rng.randrange(0, 100001), 'discoveries': rng.randrange(0, 10001)}
        res = calc_compute(vs)
        if "error" not in res and res["equations_per_field"] > 100.0:
            over += 1
    return f'100 seeded sets: {over} have a equations per field above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'fields': 4, 'equations': 400, 'links': 120, 'discoveries': 8}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

