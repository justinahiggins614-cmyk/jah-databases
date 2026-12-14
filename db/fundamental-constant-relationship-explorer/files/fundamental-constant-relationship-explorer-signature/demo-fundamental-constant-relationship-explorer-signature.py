"""Demo program for the Fundamental Constant Relationship Explorer Database (fundamental-constant-relationship-explorer-signature).
Run: python3 demo-fundamental-constant-relationship-explorer-signature.py
The calculator computes from the numbers given.
"""
# fundamental-constant-relationship-explorer-signature record 1: What A Fundamental Constant Relationship Explorer Is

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
    constants = inp.get("constants")
    measures = inp.get("measures")
    matches = inp.get("matches")
    relations = inp.get("relations")
    if not _is_whole(constants) or constants < 2 or constants > 100:
        return {"error": "The constant count must be a whole number from two to one hundred."}
    if not _is_whole(measures) or measures < 2 or measures > 10000:
        return {"error": "The measure count must be a whole number from two to ten thousand."}
    if not _is_whole(matches) or matches < 0 or matches > 10000:
        return {"error": "The match count must be a whole number from zero to ten thousand."}
    if not _is_whole(relations) or relations < 0 or relations > 1000:
        return {"error": "The relation count must be a whole number from zero to one thousand."}
    measures_per_constant = _r5(inp.get("measures") / inp.get("constants") if inp.get("constants") > 0 else 0)
    matches_per_measure = _r5(inp.get("matches") / inp.get("measures") if inp.get("measures") > 0 else 0)
    relation_rate = _r5(inp.get("relations") / inp.get("matches") * 100 if inp.get("matches") > 0 else 0)
    total_values = _r5(inp.get("constants") + inp.get("measures"))
    return {"constants": constants, "measures": measures, "matches": matches, "relations": relations, "measures_per_constant": measures_per_constant, "matches_per_measure": matches_per_measure, "relation_rate": relation_rate, "total_values": total_values}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('constants'))}, {_fmt(inp.get('measures'))}, {_fmt(inp.get('matches'))}, and {_fmt(inp.get('relations'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The measures per constant is {_fmt(res['measures_per_constant'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The measures per constant are the measures over the constants, which is {_fmt(res['measures_per_constant'])}." , f"The matches per measure are the matches over the measures, which is {_fmt(res['matches_per_measure'])}." , f"The relation rate is the relations over the matches, times one hundred, which is {_fmt(res['relation_rate'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the measures per constant times the constants gives {_fmt(_r5(res['measures_per_constant'] * (inp.get('constants'))))} which is the measure count." 
def alt_agrees(inp, res):
    return abs(_r5(res['measures_per_constant'] * (inp.get('constants'))) - (inp.get('measures'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"measures per constant {_fmt(res['measures_per_constant'])}", f"matches per measure {_fmt(res['matches_per_measure'])}", f"relation rate {_fmt(res['relation_rate'])}", f"total values {_fmt(res['total_values'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'constants': rng.randrange(2, 101), 'measures': rng.randrange(2, 10001), 'matches': rng.randrange(0, 10001), 'relations': rng.randrange(0, 1001)}
        res = calc_compute(vs)
        if "error" not in res and res["measures_per_constant"] > 100.0:
            over += 1
    return f'100 seeded sets: {over} have a measures per constant above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'constants': 10, 'measures': 1000, 'matches': 500, 'relations': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

