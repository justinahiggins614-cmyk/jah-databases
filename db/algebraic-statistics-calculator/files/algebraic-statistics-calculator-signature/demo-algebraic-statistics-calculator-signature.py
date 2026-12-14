"""Demo program for the Algebraic Statistics Calculator Database (algebraic-statistics-calculator-signature).
Run: python3 demo-algebraic-statistics-calculator-signature.py
The calculator computes from the numbers given.
"""
# algebraic-statistics-calculator-signature record 1: What An Algebraic Statistics Calculator Is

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
    variables = inp.get("variables")
    degree = inp.get("degree")
    samples = inp.get("samples")
    if not _is_whole(variables) or variables < 2 or variables > 20:
        return {"error": "The variables must be a whole number in its working range."}
    if not _is_whole(degree) or degree < 1 or degree > 10:
        return {"error": "The degree must be a whole number in its working range."}
    if not _is_whole(samples) or samples < 10 or samples > 10000:
        return {"error": "The samples must be a whole number in its working range."}
    monomials = _r5(_comb(variables + degree - 1, degree))
    parameters = _r5(monomials * 2)
    dimension = _r5(variables * degree)
    ratio = _r5(samples / monomials)
    return {"variables": int(variables), "degree": int(degree), "samples": int(samples), "monomials": monomials, "parameters": parameters, "dimension": dimension, "ratio": ratio}
def _inputs_phrase(inp):
    return f"a algebraic statistics of {_fmt(inp.get('variables'))} variables, {_fmt(inp.get('degree'))} degree and {_fmt(inp.get('samples'))} samples" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The ratio from these inputs is {_fmt(res['ratio'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The monomials are {_fmt(inp.get('variables'))} plus {_fmt(inp.get('degree'))} minus one choose {_fmt(inp.get('degree'))}, which is {_fmt(res['monomials'])}." , f"The parameters are {_fmt(res['monomials'])} times two, which is {_fmt(res['parameters'])}." , f"The dimension is {_fmt(inp.get('variables'))} times {_fmt(inp.get('degree'))}, which is {_fmt(res['dimension'])}." ]
def alt_line(inp, res):
    return f"Check the ratio the other way: {_fmt(_r5(res['samples'] / res['monomials']))} from the rounded measures, which is the ratio." 
def alt_agrees(inp, res):
    return abs(res["ratio"] - _r5(res['samples'] / res['monomials'])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"monomials {_fmt(res['monomials'])}", f"parameters {_fmt(res['parameters'])}", f"dimension {_fmt(res['dimension'])}", f"ratio {_fmt(res['ratio'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        v0 = rng.randrange(2, 21)
        v1 = rng.randrange(1, 11)
        v2 = rng.randrange(10, 10001)
        r = calc_compute({"variables": v0, "degree": v1, "samples": v2})
        if 'monomials' in r and r['monomials'] > 5:
            over += 1
    return f'100 seeded algebraic statistics calculators: {over} with more than five monomials and {100 - over} at or under it.'

inputs = {'variables': 4, 'degree': 2, 'samples': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

