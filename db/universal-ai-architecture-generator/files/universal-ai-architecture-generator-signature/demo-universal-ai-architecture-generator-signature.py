"""Demo program for the Universal AI Architecture Generator Database (universal-ai-architecture-generator-signature).
Run: python3 demo-universal-ai-architecture-generator-signature.py
The calculator computes from the numbers given.
"""
# universal-ai-architecture-generator-signature record 1: What An Universal AI Architecture Generator Is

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
    models = inp.get("models")
    layers = inp.get("layers")
    parameters = inp.get("parameters")
    trained = inp.get("trained")
    if not _is_whole(models) or models < 2 or models > 1000:
        return {"error": "The model count must be a whole number from two to one thousand."}
    if not _is_whole(layers) or layers < 2 or layers > 10000:
        return {"error": "The layer count must be a whole number from two to ten thousand."}
    if not _is_whole(parameters) or parameters < 2 or parameters > 1000000:
        return {"error": "The parameter count must be a whole number from two to one million."}
    if not _is_whole(trained) or trained < 0 or trained > 1000:
        return {"error": "The trained count must be a whole number from zero to one thousand."}
    layers_per_model = _r5(inp.get("layers") / inp.get("models") if inp.get("models") > 0 else 0)
    parameters_per_layer = _r5(inp.get("parameters") / inp.get("layers") if inp.get("layers") > 0 else 0)
    trained_share = _r5(inp.get("trained") / inp.get("models") * 100 if inp.get("models") > 0 else 0)
    total_units = _r5(inp.get("models") + inp.get("layers"))
    return {"models": models, "layers": layers, "parameters": parameters, "trained": trained, "layers_per_model": layers_per_model, "parameters_per_layer": parameters_per_layer, "trained_share": trained_share, "total_units": total_units}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('models'))}, {_fmt(inp.get('layers'))}, {_fmt(inp.get('parameters'))}, and {_fmt(inp.get('trained'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The layers per model is {_fmt(res['layers_per_model'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The layers per model are the layers over the models, which is {_fmt(res['layers_per_model'])}." , f"The parameters per layer are the parameters over the layers, which is {_fmt(res['parameters_per_layer'])}." , f"The trained share is the trained over the models, times one hundred, which is {_fmt(res['trained_share'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the layers per model times the models gives {_fmt(_r5(res['layers_per_model'] * (inp.get('models'))))} which is the layer count." 
def alt_agrees(inp, res):
    return abs(_r5(res['layers_per_model'] * (inp.get('models'))) - (inp.get('layers'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"layers per model {_fmt(res['layers_per_model'])}", f"parameters per layer {_fmt(res['parameters_per_layer'])}", f"trained share {_fmt(res['trained_share'])}", f"total units {_fmt(res['total_units'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'models': rng.randrange(2, 1001), 'layers': rng.randrange(2, 10001), 'parameters': rng.randrange(2, 1000001), 'trained': rng.randrange(0, 1001)}
        res = calc_compute(vs)
        if "error" not in res and res["layers_per_model"] > 100.0:
            over += 1
    return f'100 seeded sets: {over} have a layers per model above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'models': 10, 'layers': 1000, 'parameters': 500000, 'trained': 8}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

