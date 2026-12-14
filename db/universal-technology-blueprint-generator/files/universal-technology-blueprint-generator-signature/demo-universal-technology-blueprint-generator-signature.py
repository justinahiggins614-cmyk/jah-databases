"""Demo program for the Universal Technology Blueprint Generator Database (universal-technology-blueprint-generator-signature).
Run: python3 demo-universal-technology-blueprint-generator-signature.py
The calculator computes from the numbers given.
"""
# universal-technology-blueprint-generator-signature record 1: What An Universal Technology Blueprint Generator Is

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
    blueprints = inp.get("blueprints")
    components = inp.get("components")
    materials = inp.get("materials")
    stages = inp.get("stages")
    if not _is_whole(blueprints) or blueprints < 2 or blueprints > 1000:
        return {"error": "The blueprint count must be a whole number from two to one thousand."}
    if not _is_whole(components) or components < 2 or components > 100000:
        return {"error": "The component count must be a whole number from two to one hundred thousand."}
    if not _is_whole(materials) or materials < 2 or materials > 10000:
        return {"error": "The material count must be a whole number from two to ten thousand."}
    if not _is_whole(stages) or stages < 2 or stages > 1000:
        return {"error": "The stage count must be a whole number from two to one thousand."}
    components_per_blueprint = _r5(inp.get("components") / inp.get("blueprints") if inp.get("blueprints") > 0 else 0)
    materials_per_component = _r5(inp.get("materials") / inp.get("components") if inp.get("components") > 0 else 0)
    stages_per_blueprint = _r5(inp.get("stages") / inp.get("blueprints") if inp.get("blueprints") > 0 else 0)
    total_parts = _r5(inp.get("components") + inp.get("materials"))
    return {"blueprints": blueprints, "components": components, "materials": materials, "stages": stages, "components_per_blueprint": components_per_blueprint, "materials_per_component": materials_per_component, "stages_per_blueprint": stages_per_blueprint, "total_parts": total_parts}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('blueprints'))}, {_fmt(inp.get('components'))}, {_fmt(inp.get('materials'))}, and {_fmt(inp.get('stages'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The components per blueprint is {_fmt(res['components_per_blueprint'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The components per blueprint are the components over the blueprints, which is {_fmt(res['components_per_blueprint'])}." , f"The materials per component are the materials over the components, which is {_fmt(res['materials_per_component'])}." , f"The stages per blueprint are the stages over the blueprints, which is {_fmt(res['stages_per_blueprint'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the components per blueprint times the blueprints gives {_fmt(_r5(res['components_per_blueprint'] * (inp.get('blueprints'))))} which is the component count." 
def alt_agrees(inp, res):
    return abs(_r5(res['components_per_blueprint'] * (inp.get('blueprints'))) - (inp.get('components'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"components per blueprint {_fmt(res['components_per_blueprint'])}", f"materials per component {_fmt(res['materials_per_component'])}", f"stages per blueprint {_fmt(res['stages_per_blueprint'])}", f"total parts {_fmt(res['total_parts'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'blueprints': rng.randrange(2, 1001), 'components': rng.randrange(2, 100001), 'materials': rng.randrange(2, 10001), 'stages': rng.randrange(2, 1001)}
        res = calc_compute(vs)
        if "error" not in res and res["components_per_blueprint"] > 50.0:
            over += 1
    return f'100 seeded sets: {over} have a components per blueprint above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'blueprints': 10, 'components': 500, 'materials': 100, 'stages': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

