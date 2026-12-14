"""Demo program for the Spatial Hotspot Calculator Database (spatial-hotspot-calculator-signature).
Run: python3 demo-spatial-hotspot-calculator-signature.py
The calculator computes from the numbers given.
"""
# spatial-hotspot-calculator-signature record 1: What A Spatial Hotspot Calculator Is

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
    vs = [inp.get("value_one"), inp.get("value_two"), inp.get("value_three"), inp.get("value_four")]
    for k, v in (("first value", vs[0]), ("second value", vs[1]), ("third value", vs[2]), ("fourth value", vs[3])):
        if not _is_num(v) or v < 0 or v > 1000000:
            return {"error": "The " + k + " must be a number from zero to one million."}
    mean = _r5(sum(vs) / 4)
    var = _r5(sum((v - mean) * (v - mean) for v in vs) / 4)
    std = _r5(math.sqrt(var))
    z = _r5((vs[3] - mean) / std) if std > 0 else 0
    total = _r5(sum(vs))
    return {"value_one": vs[0], "value_two": vs[1], "value_three": vs[2], "value_four": vs[3],
            "mean": mean, "std_dev": std, "z_score": z, "total": total}
def _inputs_phrase(inp):
    return f"four values {_fmt(inp.get('value_one'))}, {_fmt(inp.get('value_two'))}, {_fmt(inp.get('value_three'))}, and {_fmt(inp.get('value_four'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The mean is the sum of the four values over four, which is {_fmt(res['mean'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The mean is the sum of the four values over four, which is {_fmt(res['mean'])}." , f"The spread is the root of the average squared distance from the mean, which is {_fmt(res['std_dev'])}." , f"The score is the fourth value less the mean over the spread, which is {_fmt(res['z_score'])}." ]
def alt_line(inp, res):
    return f"Check the total the other way: the four values added are {_fmt(_r5(res['value_one'] + res['value_two'] + res['value_three'] + res['value_four']))}, which is the total." 
def alt_agrees(inp, res):
    return abs(res["total"] - _r5(res["value_one"] + res["value_two"] + res["value_three"] + res["value_four"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"mean {_fmt(res['mean'])}", f"spread {_fmt(res['std_dev'])}", f"score {_fmt(res['z_score'])}", f"total {_fmt(res['total'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = [rng.randrange(0, 1000001) / 100 for _ in range(4)]
        mean = sum(vs) / 4
        if vs[3] > mean:
            over += 1
    return f'100 seeded sets: {over} have a fourth value above the mean and {100 - over} have it at or below the mean.'

inputs = {'value_one': 1, 'value_two': 2, 'value_three': 3, 'value_four': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

