"""Demo program for the Self-Assembling Systems Calculator Database (self-assembling-systems-calculator-signature).
Run: python3 demo-self-assembling-systems-calculator-signature.py
The calculator computes from the numbers given.
"""
# self-assembling-systems-calculator-signature record 1: What A Self-Assembling Systems Calculator Is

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
    pieces = inp.get("pieces")
    assemblies = inp.get("assemblies")
    steps = inp.get("steps")
    complete = inp.get("complete")
    if not _is_whole(pieces) or pieces < 2 or pieces > 100000:
        return {"error": "The piece count must be a whole number from two to one hundred thousand."}
    if not _is_whole(assemblies) or assemblies < 2 or assemblies > 10000:
        return {"error": "The assembly count must be a whole number from two to ten thousand."}
    if not _is_whole(steps) or steps < 2 or steps > 1000:
        return {"error": "The step count must be a whole number from two to one thousand."}
    if not _is_whole(complete) or complete < 0 or complete > 10000:
        return {"error": "The complete count must be a whole number from zero to ten thousand."}
    pieces_per_assembly = _r5(inp.get("pieces") / inp.get("assemblies") if inp.get("assemblies") > 0 else 0)
    steps_per_assembly = _r5(inp.get("steps") / inp.get("assemblies") if inp.get("assemblies") > 0 else 0)
    complete_rate = _r5(inp.get("complete") / inp.get("assemblies") * 100 if inp.get("assemblies") > 0 else 0)
    total_parts = _r5(inp.get("pieces") + inp.get("assemblies"))
    return {"pieces": pieces, "assemblies": assemblies, "steps": steps, "complete": complete, "pieces_per_assembly": pieces_per_assembly, "steps_per_assembly": steps_per_assembly, "complete_rate": complete_rate, "total_parts": total_parts}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('pieces'))}, {_fmt(inp.get('assemblies'))}, {_fmt(inp.get('steps'))}, and {_fmt(inp.get('complete'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The pieces per assembly is {_fmt(res['pieces_per_assembly'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The pieces per assembly are the pieces over the assemblies, which is {_fmt(res['pieces_per_assembly'])}." , f"The steps per assembly are the steps over the assemblies, which is {_fmt(res['steps_per_assembly'])}." , f"The complete rate is the complete over the assemblies, times one hundred, which is {_fmt(res['complete_rate'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the pieces per assembly times the assemblies gives {_fmt(_r5(res['pieces_per_assembly'] * (inp.get('assemblies'))))} which is the piece count." 
def alt_agrees(inp, res):
    return abs(_r5(res['pieces_per_assembly'] * (inp.get('assemblies'))) - (inp.get('pieces'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"pieces per assembly {_fmt(res['pieces_per_assembly'])}", f"steps per assembly {_fmt(res['steps_per_assembly'])}", f"complete rate {_fmt(res['complete_rate'])}", f"total parts {_fmt(res['total_parts'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'pieces': rng.randrange(2, 100001), 'assemblies': rng.randrange(2, 10001), 'steps': rng.randrange(2, 1001), 'complete': rng.randrange(0, 10001)}
        res = calc_compute(vs)
        if "error" not in res and res["pieces_per_assembly"] > 100.0:
            over += 1
    return f'100 seeded sets: {over} have a pieces per assembly above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'pieces': 10000, 'assemblies': 100, 'steps': 500, 'complete': 80}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

