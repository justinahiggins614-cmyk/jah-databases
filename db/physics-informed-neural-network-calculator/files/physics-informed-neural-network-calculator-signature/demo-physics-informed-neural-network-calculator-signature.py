"""Demo program for the Physics-Informed Neural Network Calculator Database (physics-informed-neural-network-calculator-signature).
Run: python3 demo-physics-informed-neural-network-calculator-signature.py
The calculator computes from the numbers given.
"""
# physics-informed-neural-network-calculator-signature record 1: What A Physics-Informed Neural Network Calculator Is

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
    points = inp.get("points")
    layers = inp.get("layers")
    neurons = inp.get("neurons")
    residual = inp.get("residual")
    if not _is_whole(points) or points < 1 or points > 100000:
        return {"error": "The point count must be a whole number from one to one hundred thousand."}
    if not _is_whole(layers) or layers < 1 or layers > 100:
        return {"error": "The layer count must be a whole number from one to one hundred."}
    if not _is_whole(neurons) or neurons < 1 or neurons > 10000:
        return {"error": "The neuron count must be a whole number from one to ten thousand."}
    if not _is_num(residual) or residual < 0 or residual > 1000:
        return {"error": "The residual must be a number from zero to one thousand."}
    points_per_layer = _r5(inp.get("points") / inp.get("layers") if inp.get("layers") > 0 else 0)
    neurons_total = _r5(inp.get("layers") * inp.get("neurons"))
    residual_per_point = _r5(inp.get("residual") / inp.get("points") if inp.get("points") > 0 else 0)
    points_per_neuron = _r5(inp.get("points") / inp.get("neurons") if inp.get("neurons") > 0 else 0)
    return {"points": points, "layers": layers, "neurons": neurons, "residual": residual, "points_per_layer": points_per_layer, "neurons_total": neurons_total, "residual_per_point": residual_per_point, "points_per_neuron": points_per_neuron}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('points'))}, {_fmt(inp.get('layers'))}, {_fmt(inp.get('neurons'))}, and {_fmt(inp.get('residual'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The points per layer is {_fmt(res['points_per_layer'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The points per layer are the points over the layers, which is {_fmt(res['points_per_layer'])}." , f"The total neurons are the layers times the neurons, which is {_fmt(res['neurons_total'])}." , f"The residual per point is the residual over the points, which is {_fmt(res['residual_per_point'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the points per layer times the layers gives {_fmt(_r5(res['points_per_layer'] * (inp.get('layers'))))} which is the point count." 
def alt_agrees(inp, res):
    return abs(_r5(res['points_per_layer'] * (inp.get('layers'))) - (inp.get('points'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"points per layer {_fmt(res['points_per_layer'])}", f"total neurons {_fmt(res['neurons_total'])}", f"residual per point {_fmt(res['residual_per_point'])}", f"points per neuron {_fmt(res['points_per_neuron'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'points': rng.randrange(1, 100001), 'layers': rng.randrange(1, 101), 'neurons': rng.randrange(1, 10001), 'residual': rng.randrange(0, 100001) / 100}
        res = calc_compute(vs)
        if "error" not in res and res["points_per_layer"] > 2500.0:
            over += 1
    return f'100 seeded sets: {over} have a points per layer above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'points': 10000, 'layers': 4, 'neurons': 50, 'residual': 25}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

