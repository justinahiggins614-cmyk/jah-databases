"""Demo program for the Knowledge Representation Calculator Database (knowledge-representation-calculator-signature).
Run: python3 demo-knowledge-representation-calculator-signature.py
The calculator computes from the numbers given.
"""
# knowledge-representation-calculator-signature record 1: What A Knowledge Representation Calculator Is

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
    concepts = inp.get("concepts")
    if not _is_whole(concepts) or concepts < 1 or concepts > 1000:
        return {"error": "The concepts must be a whole number from one to one thousand."}
    concepts = int(concepts)
    relations_per_concept = inp.get("relations_per_concept")
    if not _is_num(relations_per_concept) or relations_per_concept < 1 or relations_per_concept > 100:
        return {"error": "The relations per concept must be a number from one to one hundred."}
    attributes_per_concept = inp.get("attributes_per_concept")
    if not _is_num(attributes_per_concept) or attributes_per_concept < 1 or attributes_per_concept > 50:
        return {"error": "The attributes per concept must be a number from one to fifty."}
    total_relations = _r5(concepts * relations_per_concept)
    total_attributes = _r5(concepts * attributes_per_concept)
    total_facts = _r5(total_relations + total_attributes)
    facts_per_concept = _r5(relations_per_concept + attributes_per_concept)
    return {"concepts": concepts, "relations_per_concept": relations_per_concept, "attributes_per_concept": attributes_per_concept, "total_relations": total_relations, "total_attributes": total_attributes, "total_facts": total_facts, "facts_per_concept": facts_per_concept}
def _inputs_phrase(inp):
    return f"a knowledge representation calculator of {_fmt(inp.get('concepts'))} concepts, {_fmt(inp.get('relations_per_concept'))} relations, and {_fmt(inp.get('attributes_per_concept'))} attributes"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total relations are {_fmt(inp.get('concepts'))} times {_fmt(inp.get('relations_per_concept'))}, which is {_fmt(res['total_relations'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total relations are {_fmt(inp.get('concepts'))} times {_fmt(inp.get('relations_per_concept'))}, which is {_fmt(res['total_relations'])}." , f"The total attributes are {_fmt(inp.get('concepts'))} times {_fmt(inp.get('attributes_per_concept'))}, which is {_fmt(res['total_attributes'])}." , f"The total facts are {_fmt(res['total_relations'])} plus {_fmt(res['total_attributes'])}, which is {_fmt(res['total_facts'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the total relations plus the total attributes is {_fmt(_r5(res['total_relations'] + res['total_attributes']))}, which is the total facts." 
def alt_agrees(inp, res):
    return abs(res["total_relations"] + res["total_attributes"] - res["total_facts"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total relations {_fmt(res['total_relations'])}", f"total attributes {_fmt(res['total_attributes'])}", f"total facts {_fmt(res['total_facts'])}", f"facts per concept {_fmt(res['facts_per_concept'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        concepts = rng.randrange(1, 1001)
        relations_per_concept = rng.randrange(100, 10001) / 100
        attributes_per_concept = rng.randrange(100, 5001) / 100
        res = calc_compute({"concepts": concepts, "relations_per_concept": relations_per_concept, "attributes_per_concept": attributes_per_concept})
        if "error" not in res and res["total_relations"] > 400.0:
            over += 1
    return f'100 seeded knowledge representation calculators: {over} with total relations over 400 and {100 - over} at or under it.'

inputs = {'concepts': 100, 'relations_per_concept': 4, 'attributes_per_concept': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

