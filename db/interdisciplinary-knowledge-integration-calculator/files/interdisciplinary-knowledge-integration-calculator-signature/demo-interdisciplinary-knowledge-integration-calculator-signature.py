"""Demo program for the Interdisciplinary Knowledge Integration Calculator Database (interdisciplinary-knowledge-integration-calculator-signature).
Run: python3 demo-interdisciplinary-knowledge-integration-calculator-signature.py
The calculator computes from the numbers given.
"""
# interdisciplinary-knowledge-integration-calculator-signature record 1: What An Interdisciplinary Knowledge Integration Calculator Is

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
    if not _is_whole(fields) or fields < 1 or fields > 100:
        return {"error": "The fields must be a whole number from one to one hundred."}
    concepts = inp.get("concepts")
    if not _is_whole(concepts) or concepts < 1 or concepts > 100000:
        return {"error": "The concepts must be a whole number from one to one hundred thousand."}
    links = inp.get("links")
    if not _is_whole(links) or links < 1 or links > 1000000:
        return {"error": "The links must be a whole number from one to one million."}
    cpf = _r5(concepts / fields)
    lpc = _r5(links / concepts)
    lpf = _r5(links / fields)
    integ = _r5(links / (fields * concepts) * 100)
    return {"fields": int(fields), "concepts": int(concepts), "links": int(links), "concepts_per_field": cpf, "links_per_concept": lpc, "links_per_field": lpf, "integration": integ}
def _inputs_phrase(inp):
    return f"a map of {_fmt(inp.get('fields'))} fields with {_fmt(inp.get('concepts'))} concepts and {_fmt(inp.get('links'))} links" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The concepts per field are {_fmt(inp.get('concepts'))} over {_fmt(inp.get('fields'))}, which is {_fmt(res['concepts_per_field'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The concepts per field are {_fmt(inp.get('concepts'))} over {_fmt(inp.get('fields'))}, which is {_fmt(res['concepts_per_field'])}." , f"The links per concept are {_fmt(inp.get('links'))} over {_fmt(inp.get('concepts'))}, which is {_fmt(res['links_per_concept'])}." , f"The links per field are {_fmt(inp.get('links'))} over {_fmt(inp.get('fields'))}, which is {_fmt(res['links_per_field'])}." ]
def alt_line(inp, res):
    return f"Check the links per field the other way: the links per concept times the concepts per field are {_fmt(_r5(res['links_per_concept'] * res['concepts_per_field']))}, which is the links per field." 
def alt_agrees(inp, res):
    return abs(res["links_per_field"] - res["links_per_concept"] * res["concepts_per_field"]) <= 0.01
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"concepts per field {_fmt(res['concepts_per_field'])}", f"links per concept {_fmt(res['links_per_concept'])}", f"links per field {_fmt(res['links_per_field'])}", f"integration {_fmt(res['integration'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        f = rng.randrange(1, 101)
        c = rng.randrange(1, 100001)
        if c / f > 200:
            over += 1
    return f'100 seeded maps: {over} with over two hundred concepts per field and {100 - over} at or under two hundred.'

inputs = {'fields': 6, 'concepts': 1200, 'links': 3600}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

