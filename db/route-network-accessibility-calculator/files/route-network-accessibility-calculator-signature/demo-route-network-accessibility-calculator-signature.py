"""Demo program for the Route Network Accessibility Calculator Database (route-network-accessibility-calculator-signature).
Run: python3 demo-route-network-accessibility-calculator-signature.py
The calculator computes from the numbers given.
"""
# route-network-accessibility-calculator-signature record 1: What A Route Network Accessibility Calculator Is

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
    n = inp.get("nodes")
    e = inp.get("edges")
    L = inp.get("length")
    A = inp.get("area")
    if not _is_whole(n) or n < 3 or n > 1000000:
        return {"error": "The nodes must be a whole number from three to one million."}
    if not _is_whole(e) or e < 0 or e > 3000000:
        return {"error": "The edges must be a whole number from zero to three million."}
    if not _is_num(L) or L < 0 or L > 1000000:
        return {"error": "The length must be a number from zero to one million."}
    if not _is_num(A) or A <= 0 or A > 1000000:
        return {"error": "The area must be a number greater than zero and no more than one million."}
    beta = _r5(e / n)
    gamma = _r5(e / (3 * (n - 2)))
    alpha = _r5((e - n + 1) / (2 * n - 5))
    density = _r5(L / A)
    return {"nodes": int(n), "edges": int(e), "length": L, "area": A,
            "beta": beta, "gamma": gamma, "alpha": alpha, "density": density}
def _inputs_phrase(inp):
    return f"a network of {_fmt(inp.get('nodes'))} nodes and {_fmt(inp.get('edges'))} edges, with length {_fmt(inp.get('length'))} over an area of {_fmt(inp.get('area'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The beta index is the edges over the nodes, which is {_fmt(res['beta'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The beta index is the edges over the nodes, which is {_fmt(res['beta'])}." , f"The gamma index is the edges over three times the nodes less two, which is {_fmt(res['gamma'])}." , f"The alpha index is the edges less the nodes plus one over twice the nodes less five, which is {_fmt(res['alpha'])}." ]
def alt_line(inp, res):
    return f"Check the density the other way: the length over the area is {_fmt(_r5(res['length'] / res['area']))}, which is the density." 
def alt_agrees(inp, res):
    return abs(res["density"] - _r5(res["length"] / res["area"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"beta index {_fmt(res['beta'])}", f"gamma index {_fmt(res['gamma'])}", f"alpha index {_fmt(res['alpha'])}", f"density {_fmt(res['density'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(3, 1000001)
        e = rng.randrange(0, 3000001)
        if e / n > 1:
            over += 1
    return f'100 seeded networks: {over} have more edges than nodes and {100 - over} have edges no more than nodes.'

inputs = {'nodes': 10, 'edges': 16, 'length': 100, 'area': 50}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

