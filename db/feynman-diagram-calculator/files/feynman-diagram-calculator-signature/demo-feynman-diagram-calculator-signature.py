"""Demo program for the Feynman Diagram Calculator Database (feynman-diagram-calculator-signature).
Run: python3 demo-feynman-diagram-calculator-signature.py
The calculator computes from the numbers given.
"""
# feynman-diagram-calculator-signature record 1: What A Feynman Diagram Calculator Is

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
    vertices = inp.get("vertices")
    loops = inp.get("loops")
    external = inp.get("external")
    if not _is_whole(vertices) or vertices < 1 or vertices > 20:
        return {"error": "The vertices must be a whole number in its working range."}
    if not _is_whole(loops) or loops < 0 or loops > 10:
        return {"error": "The loops must be a whole number in its working range."}
    if not _is_whole(external) or external < 2 or external > 10:
        return {"error": "The external lines must be a whole number in its working range."}
    internal_lines = _r5(vertices + loops - 1)
    symmetry = _r5(1 / pow(2, loops))
    amplitude = _r5(pow(0.5, vertices))
    total_factor = _r5(amplitude * symmetry * external)
    return {"vertices": int(vertices), "loops": int(loops), "external": int(external), "internal_lines": internal_lines, "symmetry": symmetry, "amplitude": amplitude, "total_factor": total_factor}
def _inputs_phrase(inp):
    return f"a Feynman diagram of {_fmt(inp.get('vertices'))} vertices, {_fmt(inp.get('loops'))} loops and {_fmt(inp.get('external'))} lines" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total factor from these inputs is {_fmt(res['total_factor'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The internal lines are {_fmt(inp.get('vertices'))} plus {_fmt(inp.get('loops'))} minus one, which is {_fmt(res['internal_lines'])}." , f"The symmetry factor is one over two to the {_fmt(inp.get('loops'))}, which is {_fmt(res['symmetry'])}." , f"The amplitude is one half to the {_fmt(inp.get('vertices'))}, which is {_fmt(res['amplitude'])}." ]
def alt_line(inp, res):
    return f"Check the total factor the other way: {_fmt(_r5(res['amplitude'] * res['symmetry'] * res['external']))} from the rounded measures, which is the total factor." 
def alt_agrees(inp, res):
    return abs(res["total_factor"] - _r5(res['amplitude'] * res['symmetry'] * res['external'])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"internal lines {_fmt(res['internal_lines'])}", f"symmetry factor {_fmt(res['symmetry'])}", f"amplitude {_fmt(res['amplitude'])}", f"total factor {_fmt(res['total_factor'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        v0 = rng.randrange(1, 21)
        v1 = rng.randrange(0, 11)
        v2 = rng.randrange(2, 11)
        r = calc_compute({"vertices": v0, "loops": v1, "external": v2})
        if 'internal_lines' in r and r['internal_lines'] > 2:
            over += 1
    return f'100 seeded feynman diagram calculators: {over} with more than two internal lines and {100 - over} at or under it.'

inputs = {'vertices': 4, 'loops': 2, 'external': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

