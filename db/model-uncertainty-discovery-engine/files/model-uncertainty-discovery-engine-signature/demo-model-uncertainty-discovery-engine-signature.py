"""Demo program for the Model Uncertainty Discovery Engine Database (model-uncertainty-discovery-engine-signature).
Run: python3 demo-model-uncertainty-discovery-engine-signature.py
The calculator computes from the numbers given.
"""
# model-uncertainty-discovery-engine-signature record 1: What A Model Uncertainty Discovery Engine Is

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
    params = inp.get("params")
    samples = inp.get("samples")
    errors = inp.get("errors")
    if not _is_whole(models) or models < 2 or models > 1000:
        return {"error": "The model count must be a whole number from two to one thousand."}
    if not _is_whole(params) or params < 2 or params > 100000:
        return {"error": "The param count must be a whole number from two to one hundred thousand."}
    if not _is_whole(samples) or samples < 2 or samples > 100000:
        return {"error": "The sample count must be a whole number from two to one hundred thousand."}
    if not _is_whole(errors) or errors < 2 or errors > 10000:
        return {"error": "The error count must be a whole number from two to ten thousand."}
    params_per_model = _r5(inp.get("params") / inp.get("models") if inp.get("models") > 0 else 0)
    samples_per_model = _r5(inp.get("samples") / inp.get("models") if inp.get("models") > 0 else 0)
    error_rate = _r5(inp.get("errors") / inp.get("samples") * 100 if inp.get("samples") > 0 else 0)
    total_parts = _r5(inp.get("params") + inp.get("samples"))
    return {"models": models, "params": params, "samples": samples, "errors": errors, "params_per_model": params_per_model, "samples_per_model": samples_per_model, "error_rate": error_rate, "total_parts": total_parts}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('models'))}, {_fmt(inp.get('params'))}, {_fmt(inp.get('samples'))}, and {_fmt(inp.get('errors'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The params per model is {_fmt(res['params_per_model'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The params per model are the params over the models, which is {_fmt(res['params_per_model'])}." , f"The samples per model are the samples over the models, which is {_fmt(res['samples_per_model'])}." , f"The error rate is the errors over the samples, times one hundred, which is {_fmt(res['error_rate'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the params per model times the models gives {_fmt(_r5(res['params_per_model'] * (inp.get('models'))))} which is the param count." 
def alt_agrees(inp, res):
    return abs(_r5(res['params_per_model'] * (inp.get('models'))) - (inp.get('params'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"params per model {_fmt(res['params_per_model'])}", f"samples per model {_fmt(res['samples_per_model'])}", f"error rate {_fmt(res['error_rate'])}", f"total parts {_fmt(res['total_parts'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'models': rng.randrange(2, 1001), 'params': rng.randrange(2, 100001), 'samples': rng.randrange(2, 100001), 'errors': rng.randrange(2, 10001)}
        res = calc_compute(vs)
        if "error" not in res and res["params_per_model"] > 100.0:
            over += 1
    return f'100 seeded sets: {over} have a params per model above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'models': 10, 'params': 1000, 'samples': 500, 'errors': 50}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

