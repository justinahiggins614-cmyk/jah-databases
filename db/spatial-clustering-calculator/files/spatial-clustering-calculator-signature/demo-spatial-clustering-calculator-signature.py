"""Demo program for the Spatial Clustering Calculator Database (spatial-clustering-calculator-signature).
Run: python3 demo-spatial-clustering-calculator-signature.py
The calculator computes from the numbers given.
"""
# spatial-clustering-calculator-signature record 1: What A Spatial Clustering Calculator Is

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
    vs = [inp.get("v_one"), inp.get("v_two"), inp.get("v_three"), inp.get("v_four")]
    for v in vs:
        if not _is_num(v) or v < -10000 or v > 10000:
            return {"error": "Each value must be a number from minus ten thousand to ten thousand."}
    c1 = min(vs)
    c2 = max(vs)
    g1 = [v for v in vs if abs(v - c1) <= abs(v - c2)]
    g2 = [v for v in vs if abs(v - c1) > abs(v - c2)]
    n1 = _r5(sum(g1) / len(g1)) if g1 else c1
    n2 = _r5(sum(g2) / len(g2)) if g2 else c2
    within = _r5(sum((v - n1) ** 2 for v in g1) + sum((v - n2) ** 2 for v in g2))
    mean = _r5(sum(vs) / 4)
    between = _r5(len(g1) * (n1 - mean) ** 2 + len(g2) * (n2 - mean) ** 2)
    return {"v_one": vs[0], "v_two": vs[1], "v_three": vs[2], "v_four": vs[3],
            "center_one": n1, "center_two": n2, "within_ss": within, "between_ss": between}
def _inputs_phrase(inp):
    return f"a line of four values {_fmt(inp.get('v_one'))}, {_fmt(inp.get('v_two'))}, {_fmt(inp.get('v_three'))}, and {_fmt(inp.get('v_four'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The first centre is the mean of the values nearer the smallest value, which is {_fmt(res['center_one'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The first centre is the mean of the values nearer the smallest value, which is {_fmt(res['center_one'])}." , f"The second centre is the mean of the values nearer the largest value, which is {_fmt(res['center_two'])}." , f"The within sum is the squared distance of each value from its own centre, added, which is {_fmt(res['within_ss'])}." ]
def alt_line(inp, res):
    return f"Check the split the other way: the within sum plus the between sum is {_fmt(_r5(res['within_ss'] + res['between_ss']))}, which is the total sum of squares." 
def alt_agrees(inp, res):
    return abs(_r5(res["within_ss"] + res["between_ss"]) - _r5(sum((v - _r5(sum([res["v_one"], res["v_two"], res["v_three"], res["v_four"]]) / 4)) ** 2 for v in [res["v_one"], res["v_two"], res["v_three"], res["v_four"]]))) <= 0.0001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"first centre {_fmt(res['center_one'])}", f"second centre {_fmt(res['center_two'])}", f"within sum {_fmt(res['within_ss'])}", f"between sum {_fmt(res['between_ss'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = [rng.randrange(-10000, 10001) / 100 for _ in range(4)]
        if max(vs) - min(vs) > 100:
            over += 1
    return f'100 seeded lines: {over} spread wider than one hundred and {100 - over} spread one hundred or less.'

inputs = {'v_one': 1, 'v_two': 2, 'v_three': 8, 'v_four': 9}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

