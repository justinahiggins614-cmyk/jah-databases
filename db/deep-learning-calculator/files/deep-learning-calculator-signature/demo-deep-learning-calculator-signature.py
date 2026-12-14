"""Demo program for the Deep Learning Calculator Database (deep-learning-calculator-signature).
Run: python3 demo-deep-learning-calculator-signature.py
The calculator computes from the numbers given.
"""
# deep-learning-calculator-signature record 1: What A Deep Learning Calculator Is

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
    # banker's rounding and diverges on exact .5 boundaries.
    r = math.floor(float(v) * 100000 + 0.5) / 100000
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

def calc_compute(inp):
    params = inp.get("params")
    examples = inp.get("examples")
    epochs = inp.get("epochs")
    gpu = inp.get("gpu_tflops")
    if not _is_num(params) or params < 0:
        return {"error": "The parameters must be a number that is not negative."}
    if not _is_num(examples) or examples < 0:
        return {"error": "The examples must be a number that is not negative."}
    if not _is_num(epochs) or epochs <= 0:
        return {"error": "The epochs must be a number larger than zero."}
    if not _is_num(gpu) or gpu <= 0:
        return {"error": "The speed must be a number larger than zero."}
    total = 6.0 * params * examples * epochs
    seconds = total / (gpu * 1000000000000.0)
    return {"params": params, "examples": examples, "epochs": epochs, "gpu_tflops": gpu,
            "total_flops": _r5(total), "training_seconds": _r5(seconds),
            "training_hours": _r5(seconds / 3600.0)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('params'))} parameters, {_fmt(inp.get('examples'))} examples, "
            f"{_fmt(inp.get('epochs'))} epochs, and a speed of {_fmt(inp.get('gpu_tflops'))} teraflops")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"Six times {_fmt(inp.get('params'))} parameters times {_fmt(inp.get('examples'))} examples "
            f"times {_fmt(inp.get('epochs'))} epochs is {_fmt(res['total_flops'])} operations.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    p = inp.get("params")
    e = inp.get("examples")
    n = inp.get("epochs")
    g = inp.get("gpu_tflops")
    return [f"The operations are six times {_fmt(p)} times {_fmt(e)} times {_fmt(n)}, which is {_fmt(res['total_flops'])} operations.",
            f"The seconds are {_fmt(res['total_flops'])} operations over {_fmt(g)} teraflops, which is {_fmt(res['training_seconds'])} seconds.",
            f"The hours are {_fmt(res['training_seconds'])} seconds over thirty-six hundred, which is {_fmt(res['training_hours'])} hours."]

def alt_line(inp, res):
    return (f"Work it the other way: {_fmt(res['training_seconds'])} seconds over thirty-six hundred is "
            f"{_fmt(_r5(res['training_seconds'] / 3600.0))} hours, the same training time.")

def alt_agrees(inp, res):
    return abs(_r5(res["training_seconds"] / 3600.0) - res["training_hours"]) <= 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"total operations {_fmt(res['total_flops'])}",
            f"training time {_fmt(res['training_seconds'])} seconds",
            f"training time {_fmt(res['training_hours'])} hours"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        p = 10000 + rng.randrange(0, 990001)
        e = 1000 + rng.randrange(0, 49001)
        n = 1 + rng.randrange(0, 5)
        g = 1 + rng.randrange(0, 50)
        if 6.0 * p * e * n / (g * 1000000000000.0) > 60:
            over += 1
    return f"100 seeded training runs: {over} taking more than 60 seconds and {100 - over} at or under it."

inputs = {'params': 100000000, 'examples': 50000, 'epochs': 3, 'gpu_tflops': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

