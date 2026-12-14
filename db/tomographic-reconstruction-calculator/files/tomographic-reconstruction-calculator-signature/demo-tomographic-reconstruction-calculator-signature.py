"""Demo program for the Tomographic Reconstruction Calculator Database (tomographic-reconstruction-calculator-signature).
Run: python3 demo-tomographic-reconstruction-calculator-signature.py
The calculator computes from the numbers given.
"""
# tomographic-reconstruction-calculator-signature record 1: What A Tomographic Reconstruction Calculator Is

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
    vs = [inp.get("proj_one"), inp.get("proj_two"), inp.get("proj_three"), inp.get("proj_four")]
    for k, v in (("first projection", vs[0]), ("second projection", vs[1]), ("third projection", vs[2]), ("fourth projection", vs[3])):
        if not _is_num(v) or v < 0 or v > 1000000:
            return {"error": "The " + k + " must be a number from zero to one million."}
    mean = _r5(sum(vs) / 4)
    total = _r5(sum(vs))
    mx = _r5(max(vs))
    mn = _r5(min(vs))
    return {"proj_one": vs[0], "proj_two": vs[1], "proj_three": vs[2], "proj_four": vs[3],
            "mean": mean, "total": total, "maximum": mx, "minimum": mn}
def _inputs_phrase(inp):
    return f"four projections {_fmt(inp.get('proj_one'))}, {_fmt(inp.get('proj_two'))}, {_fmt(inp.get('proj_three'))}, and {_fmt(inp.get('proj_four'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The mean is the sum of the four projections over four, which is {_fmt(res['mean'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The mean is the sum of the four projections over four, which is {_fmt(res['mean'])}." , f"The total is the sum of the four projections, which is {_fmt(res['total'])}." , f"The maximum is the largest of the four projections, which is {_fmt(res['maximum'])}." ]
def alt_line(inp, res):
    return f"Check the total the other way: the four projections added are {_fmt(_r5(res['proj_one'] + res['proj_two'] + res['proj_three'] + res['proj_four']))}, which is the total." 
def alt_agrees(inp, res):
    return abs(res["total"] - _r5(res["proj_one"] + res["proj_two"] + res["proj_three"] + res["proj_four"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"mean {_fmt(res['mean'])}", f"total {_fmt(res['total'])}", f"maximum {_fmt(res['maximum'])}", f"minimum {_fmt(res['minimum'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = [rng.randrange(0, 1000001) / 100 for _ in range(4)]
        if max(vs) - min(vs) > 100:
            over += 1
    return f'100 seeded sets: {over} spread more than one hundred and {100 - over} spread one hundred or less.'

inputs = {'proj_one': 10, 'proj_two': 20, 'proj_three': 15, 'proj_four': 25}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

