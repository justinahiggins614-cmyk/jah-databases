"""Demo program for the AI Hardware Capacity Calculator Database (ai-hardware-capacity-calculator-signature).
Run: python3 demo-ai-hardware-capacity-calculator-signature.py
The calculator computes from the numbers given.
"""
# ai-hardware-capacity-calculator-signature record 1: What An AI Hardware Capacity Calculator Is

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
    # values pass through unchanged so the caller's finite check can
    # refuse them honestly instead of math.floor(inf) raising.
    fv = float(v)
    if not math.isfinite(fv):
        return fv
    r = math.floor(fv * 100000 + 0.5) / 100000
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
    memory = inp.get("gpu_memory_gb")
    bpp = inp.get("bytes_per_param")
    params = inp.get("model_params_billions")
    if not _is_num(memory) or memory <= 0 or memory > 10000:
        return {"error": "The graphics memory must be a number larger than zero."}
    if not _is_whole(bpp) or bpp not in (1, 2, 4, 8):
        return {"error": "The bytes for each parameter must be one, two, four, or eight."}
    if not _is_num(params) or params < 0 or params > 1000000:
        return {"error": "The model size must be a number from zero to one million."}
    model_mem = params * bpp
    max_params = memory / bpp
    util = model_mem / memory * 100.0
    if not (math.isfinite(model_mem) and math.isfinite(max_params) and math.isfinite(util)):
        return {"error": "The calculation grew too large to give a finite answer."}
    return {"gpu_memory_gb": memory, "bytes_per_param": bpp,
            "model_params_billions": params,
            "model_memory_gb": _r5(model_mem), "max_params_billions": _r5(max_params),
            "utilization_percent": _r5(util)}

def _inputs_phrase(inp):
    return (f"graphics memory {_fmt(inp.get('gpu_memory_gb'))} gigabytes with "
            f"{_fmt(inp.get('bytes_per_param'))} bytes for each parameter and a model of "
            f"{_fmt(inp.get('model_params_billions'))} billion parameters")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The model memory is {_fmt(inp.get('model_params_billions'))} billion parameters times "
            f"{_fmt(inp.get('bytes_per_param'))} bytes, which is {_fmt(res['model_memory_gb'])} gigabytes.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    m = inp.get("gpu_memory_gb")
    b = inp.get("bytes_per_param")
    p = inp.get("model_params_billions")
    return [f"The graphics memory is {_fmt(m)} gigabytes.",
            f"Each parameter takes {_fmt(b)} bytes.",
            f"The model memory is {_fmt(p)} times {_fmt(b)}, which is {_fmt(res['model_memory_gb'])} gigabytes.",
            f"The largest model that fits is {_fmt(m)} over {_fmt(b)}, which is {_fmt(res['max_params_billions'])} billion parameters.",
            f"The use is the model memory over the graphics memory, as a part of a hundred, which is {_fmt(res['utilization_percent'])}."]

def alt_line(inp, res):
    p = inp.get("model_params_billions")
    util_alt = p / res["max_params_billions"] * 100.0
    return (f"Work it from the largest model: {_fmt(p)} over {_fmt(res['max_params_billions'])} "
            f"times one hundred is {_fmt(_r5(util_alt))}, the same use.")

def alt_agrees(inp, res):
    p = inp.get("model_params_billions")
    return abs(_r5(p / res["max_params_billions"] * 100.0) - res["utilization_percent"]) <= 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"model memory {_fmt(res['model_memory_gb'])} gigabytes",
            f"largest model {_fmt(res['max_params_billions'])} billion parameters",
            f"use {_fmt(res['utilization_percent'])}"]

def seeded_hundred():
    rng = random.Random(7)
    fits = 0
    for _ in range(100):
        m = 8 + rng.randrange(0, 249)
        b = rng.choice([1, 2, 4, 8])
        p = 1 + rng.randrange(0, 199)
        if p * b <= m:
            fits += 1
    return f"100 seeded models: {fits} fit in their graphics memory and {100 - fits} do not fit."

inputs = {'gpu_memory_gb': 80, 'bytes_per_param': 2, 'model_params_billions': 70}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

