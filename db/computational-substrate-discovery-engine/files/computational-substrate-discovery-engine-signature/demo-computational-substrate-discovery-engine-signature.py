"""Demo program for the Computational Substrate Discovery Engine Database (computational-substrate-discovery-engine-signature).
Run: python3 demo-computational-substrate-discovery-engine-signature.py
The calculator computes from the numbers given.
"""
# computational-substrate-discovery-engine-signature record 1: What A Computational Substrate Discovery Engine Is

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
    substrates = inp.get("substrates")
    materials = inp.get("materials")
    properties = inp.get("properties")
    trials = inp.get("trials")
    if not _is_whole(substrates) or substrates < 2 or substrates > 1000:
        return {"error": "The substrate count must be a whole number from two to one thousand."}
    if not _is_whole(materials) or materials < 2 or materials > 10000:
        return {"error": "The material count must be a whole number from two to ten thousand."}
    if not _is_whole(properties) or properties < 2 or properties > 100000:
        return {"error": "The property count must be a whole number from two to one hundred thousand."}
    if not _is_whole(trials) or trials < 2 or trials > 10000:
        return {"error": "The trial count must be a whole number from two to ten thousand."}
    materials_per_substrate = _r5(inp.get("materials") / inp.get("substrates") if inp.get("substrates") > 0 else 0)
    properties_per_material = _r5(inp.get("properties") / inp.get("materials") if inp.get("materials") > 0 else 0)
    trials_per_substrate = _r5(inp.get("trials") / inp.get("substrates") if inp.get("substrates") > 0 else 0)
    total_candidates = _r5(inp.get("materials") + inp.get("properties"))
    return {"substrates": substrates, "materials": materials, "properties": properties, "trials": trials, "materials_per_substrate": materials_per_substrate, "properties_per_material": properties_per_material, "trials_per_substrate": trials_per_substrate, "total_candidates": total_candidates}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('substrates'))}, {_fmt(inp.get('materials'))}, {_fmt(inp.get('properties'))}, and {_fmt(inp.get('trials'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The materials per substrate is {_fmt(res['materials_per_substrate'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The materials per substrate are the materials over the substrates, which is {_fmt(res['materials_per_substrate'])}." , f"The properties per material are the properties over the materials, which is {_fmt(res['properties_per_material'])}." , f"The trials per substrate are the trials over the substrates, which is {_fmt(res['trials_per_substrate'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the materials per substrate times the substrates gives {_fmt(_r5(res['materials_per_substrate'] * (inp.get('substrates'))))} which is the material count." 
def alt_agrees(inp, res):
    return abs(_r5(res['materials_per_substrate'] * (inp.get('substrates'))) - (inp.get('materials'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"materials per substrate {_fmt(res['materials_per_substrate'])}", f"properties per material {_fmt(res['properties_per_material'])}", f"trials per substrate {_fmt(res['trials_per_substrate'])}", f"total candidates {_fmt(res['total_candidates'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'substrates': rng.randrange(2, 1001), 'materials': rng.randrange(2, 10001), 'properties': rng.randrange(2, 100001), 'trials': rng.randrange(2, 10001)}
        res = calc_compute(vs)
        if "error" not in res and res["materials_per_substrate"] > 5.0:
            over += 1
    return f'100 seeded sets: {over} have a materials per substrate above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'substrates': 10, 'materials': 50, 'properties': 200, 'trials': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

