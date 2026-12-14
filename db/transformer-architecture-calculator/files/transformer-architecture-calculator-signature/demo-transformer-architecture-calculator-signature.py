"""Demo program for the Transformer Architecture Calculator Database (transformer-architecture-calculator-signature).
Run: python3 demo-transformer-architecture-calculator-signature.py
The calculator computes from the numbers given.
"""
# transformer-architecture-calculator-signature record 1: What A Transformer Architecture Calculator Is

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
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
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

def _sigmoid(z):
    if z >= 0:
        return 1.0 / (1.0 + math.exp(-z))
    ez = math.exp(z)
    return ez / (1.0 + ez)

def calc_compute(inp):
    d = inp.get("d_model")
    heads = inp.get("n_heads")
    dff = inp.get("d_ff")
    layers = inp.get("n_layers")
    bpp = inp.get("bytes_per_param")
    for _v in (d, heads, dff, layers, bpp):
        if not _is_num(_v):
            return {"error": "Each input must be a number."}
    if not _is_whole(d) or d <= 0:
        return {"error": "The model size must be a whole number above zero."}
    if not _is_whole(heads) or heads <= 0:
        return {"error": "The heads must be a whole number above zero."}
    if not _is_whole(dff) or dff < 0:
        return {"error": "The feed-forward size must be a whole number that is not negative."}
    if not _is_whole(layers) or layers <= 0:
        return {"error": "The layers must be a whole number above zero."}
    if bpp <= 0:
        return {"error": "The bytes for each parameter must be above zero."}
    if d % heads != 0:
        return {"error": "The model size must divide evenly by the heads."}
    head_dim = d // heads
    att = 4 * d * d
    ffn = 2 * d * dff
    per = att + ffn
    total = per * layers
    return {"d_model": d, "n_heads": heads, "d_ff": dff, "n_layers": layers,
            "bytes_per_param": bpp, "head_dim": head_dim,
            "attention_params": att, "ffn_params": ffn, "params_per_layer": per,
            "total_params": total, "memory_mb": _r5(total * bpp / 1048576.0)}

def _inputs_phrase(inp):
    return (f"a model size of {_fmt(inp.get('d_model'))}, {_fmt(inp.get('n_heads'))} heads, "
            f"a feed-forward size of {_fmt(inp.get('d_ff'))}, {_fmt(inp.get('n_layers'))} layers, "
            f"and {_fmt(inp.get('bytes_per_param'))} bytes for each parameter")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"the total is {_fmt(inp.get('n_layers'))} layers times {_fmt(res['params_per_layer'])} "
            f"parameters a layer, which is {_fmt(res['total_params'])} parameters.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    d = inp.get("d_model")
    heads = inp.get("n_heads")
    dff = inp.get("d_ff")
    layers = inp.get("n_layers")
    bpp = inp.get("bytes_per_param")
    return [f"The head size is {_fmt(d)} over {_fmt(heads)}, which is {_fmt(res['head_dim'])}.",
            f"The attention parameters a layer are four times {_fmt(d)} squared, which is {_fmt(res['attention_params'])}.",
            f"The feed-forward parameters a layer are twice {_fmt(d)} times {_fmt(dff)}, which is {_fmt(res['ffn_params'])}.",
            f"The parameters a layer are {_fmt(res['attention_params'])} plus {_fmt(res['ffn_params'])}, which is {_fmt(res['params_per_layer'])}.",
            f"The total is {_fmt(res['params_per_layer'])} times {_fmt(layers)} layers, which is {_fmt(res['total_params'])} parameters, and the memory is {_fmt(res['memory_mb'])} megabytes."]

def alt_line(inp, res):
    return (f"Work it from the parts: {_fmt(res['attention_params'])} plus {_fmt(res['ffn_params'])} "
            f"is {_fmt(res['params_per_layer'])} a layer, times {_fmt(inp.get('n_layers'))} layers "
            f"is {_fmt(res['total_params'])}.")

def alt_agrees(inp, res):
    return (res["attention_params"] + res["ffn_params"] == res["params_per_layer"]
            and res["params_per_layer"] * inp.get("n_layers") == res["total_params"])

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"head size {_fmt(res['head_dim'])}",
            f"attention parameters {_fmt(res['attention_params'])}",
            f"feed-forward parameters {_fmt(res['ffn_params'])}",
            f"parameters per layer {_fmt(res['params_per_layer'])}",
            f"total parameters {_fmt(res['total_params'])}",
            f"memory {_fmt(res['memory_mb'])} megabytes"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = 8 * (1 + rng.randrange(0, 64))
        heads = rng.choice([1, 2, 4, 8])
        dff = 16 * (1 + rng.randrange(0, 128))
        layers = 1 + rng.randrange(0, 12)
        total = (4 * d * d + 2 * d * dff) * layers
        if total > 10000000:
            over += 1
    return f"100 seeded transformers: {over} with over ten million parameters and {100 - over} at or under it."

inputs = {'d_model': 512, 'n_heads': 8, 'd_ff': 2048, 'n_layers': 6, 'bytes_per_param': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

