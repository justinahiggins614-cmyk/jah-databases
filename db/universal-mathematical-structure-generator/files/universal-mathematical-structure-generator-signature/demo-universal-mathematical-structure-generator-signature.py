"""Demo program for the Universal Mathematical Structure Generator Database (universal-mathematical-structure-generator-signature).
Run: python3 demo-universal-mathematical-structure-generator-signature.py
The calculator computes from the numbers given.
"""
# universal-mathematical-structure-generator-signature record 1: What An Universal Mathematical Structure Generator Is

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
    structures = inp.get("structures")
    elements = inp.get("elements")
    relations = inp.get("relations")
    axioms = inp.get("axioms")
    if not _is_whole(structures) or structures < 1 or structures > 10000:
        return {"error": "The structure count must be a whole number from one to ten thousand."}
    if not _is_whole(elements) or elements < 1 or elements > 100000:
        return {"error": "The element count must be a whole number from one to one hundred thousand."}
    if not _is_whole(relations) or relations < 1 or relations > 100000:
        return {"error": "The relation count must be a whole number from one to one hundred thousand."}
    if not _is_whole(axioms) or axioms < 1 or axioms > 1000:
        return {"error": "The axiom count must be a whole number from one to one thousand."}
    elements_per_structure = _r5(inp.get("elements") / inp.get("structures") if inp.get("structures") > 0 else 0)
    relations_per_structure = _r5(inp.get("relations") / inp.get("structures") if inp.get("structures") > 0 else 0)
    axioms_per_structure = _r5(inp.get("axioms") / inp.get("structures") if inp.get("structures") > 0 else 0)
    total_parts = _r5(inp.get("elements") + inp.get("relations"))
    return {"structures": structures, "elements": elements, "relations": relations, "axioms": axioms, "elements_per_structure": elements_per_structure, "relations_per_structure": relations_per_structure, "axioms_per_structure": axioms_per_structure, "total_parts": total_parts}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('structures'))}, {_fmt(inp.get('elements'))}, {_fmt(inp.get('relations'))}, and {_fmt(inp.get('axioms'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The elements per structure is {_fmt(res['elements_per_structure'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The elements per structure are the elements over the structures, which is {_fmt(res['elements_per_structure'])}." , f"The relations per structure are the relations over the structures, which is {_fmt(res['relations_per_structure'])}." , f"The axioms per structure are the axioms over the structures, which is {_fmt(res['axioms_per_structure'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the elements per structure times the structures gives {_fmt(_r5(res['elements_per_structure'] * (inp.get('structures'))))} which is the element count." 
def alt_agrees(inp, res):
    return abs(_r5(res['elements_per_structure'] * (inp.get('structures'))) - (inp.get('elements'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"elements per structure {_fmt(res['elements_per_structure'])}", f"relations per structure {_fmt(res['relations_per_structure'])}", f"axioms per structure {_fmt(res['axioms_per_structure'])}", f"total parts {_fmt(res['total_parts'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'structures': rng.randrange(1, 10001), 'elements': rng.randrange(1, 100001), 'relations': rng.randrange(1, 100001), 'axioms': rng.randrange(1, 1001)}
        res = calc_compute(vs)
        if "error" not in res and res["elements_per_structure"] > 50.0:
            over += 1
    return f'100 seeded sets: {over} have a elements per structure above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'structures': 10, 'elements': 500, 'relations': 200, 'axioms': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

