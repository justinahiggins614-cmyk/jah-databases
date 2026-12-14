"""Demo program for the Universal Equation-to-Application Generator Database (universal-equation-to-application-generator-signature).
Run: python3 demo-universal-equation-to-application-generator-signature.py
The calculator computes from the numbers given.
"""
# universal-equation-to-application-generator-signature record 1: What An Universal Equation-to-Application Generator Is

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
    equations = inp.get("equations")
    applications = inp.get("applications")
    fields = inp.get("fields")
    links = inp.get("links")
    if not _is_whole(equations) or equations < 2 or equations > 10000:
        return {"error": "The equation count must be a whole number from two to ten thousand."}
    if not _is_whole(applications) or applications < 2 or applications > 10000:
        return {"error": "The application count must be a whole number from two to ten thousand."}
    if not _is_whole(fields) or fields < 2 or fields > 1000:
        return {"error": "The field count must be a whole number from two to one thousand."}
    if not _is_whole(links) or links < 2 or links > 100000:
        return {"error": "The link count must be a whole number from two to one hundred thousand."}
    applications_per_equation = _r5(inp.get("applications") / inp.get("equations") if inp.get("equations") > 0 else 0)
    links_per_field = _r5(inp.get("links") / inp.get("fields") if inp.get("fields") > 0 else 0)
    fields_per_equation = _r5(inp.get("fields") / inp.get("equations") if inp.get("equations") > 0 else 0)
    total_items = _r5(inp.get("equations") + inp.get("links"))
    return {"equations": equations, "applications": applications, "fields": fields, "links": links, "applications_per_equation": applications_per_equation, "links_per_field": links_per_field, "fields_per_equation": fields_per_equation, "total_items": total_items}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('equations'))}, {_fmt(inp.get('applications'))}, {_fmt(inp.get('fields'))}, and {_fmt(inp.get('links'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The applications per equation is {_fmt(res['applications_per_equation'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The applications per equation are the applications over the equations, which is {_fmt(res['applications_per_equation'])}." , f"The links per field are the links over the fields, which is {_fmt(res['links_per_field'])}." , f"The fields per equation are the fields over the equations, which is {_fmt(res['fields_per_equation'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the links per field times the fields gives {_fmt(_r5(res['links_per_field'] * (inp.get('fields'))))} which is the link count." 
def alt_agrees(inp, res):
    return abs(_r5(res['links_per_field'] * (inp.get('fields'))) - (inp.get('links'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"applications per equation {_fmt(res['applications_per_equation'])}", f"links per field {_fmt(res['links_per_field'])}", f"fields per equation {_fmt(res['fields_per_equation'])}", f"total items {_fmt(res['total_items'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'equations': rng.randrange(2, 10001), 'applications': rng.randrange(2, 10001), 'fields': rng.randrange(2, 1001), 'links': rng.randrange(2, 100001)}
        res = calc_compute(vs)
        if "error" not in res and res["applications_per_equation"] > 0.5:
            over += 1
    return f'100 seeded sets: {over} have a applications per equation above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'equations': 100, 'applications': 50, 'fields': 10, 'links': 200}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

