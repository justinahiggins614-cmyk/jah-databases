"""Demo program for the Neural Network Calculator Database (neural-network-calculator-signature).
Run: python3 demo-neural-network-calculator-signature.py
The calculator computes from the numbers given.
"""
# neural-network-calculator-signature record 1: What A Neural Network Calculator Is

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
    ind = inp.get("input_dim")
    hid = inp.get("hidden_units")
    layers = inp.get("hidden_layers")
    outd = inp.get("output_dim")
    bpp = inp.get("bytes_per_param")
    if not _is_whole(ind) or ind < 1:
        return {"error": "The input size must be a whole number of one or more."}
    if not _is_whole(hid) or hid < 1:
        return {"error": "The hidden units must be a whole number of one or more."}
    if not _is_whole(layers) or layers < 1:
        return {"error": "The hidden layers must be a whole number of one or more."}
    if not _is_whole(outd) or outd < 1:
        return {"error": "The output size must be a whole number of one or more."}
    if not _is_num(bpp) or bpp <= 0:
        return {"error": "The bytes per parameter must be a number larger than zero."}
    first = (ind + 1) * hid
    hidden = (hid + 1) * hid * (layers - 1) if layers > 1 else 0
    outp = (hid + 1) * outd
    total = first + hidden + outp
    mem = total * bpp / 1048576.0
    return {"input_dim": ind, "hidden_units": hid, "hidden_layers": layers,
            "output_dim": outd, "bytes_per_param": bpp,
            "first_layer_params": first, "hidden_layer_params": hidden,
            "output_layer_params": outp, "total_params": total,
            "memory_mb": _r5(mem)}

def _inputs_phrase(inp):
    return (f"a network with an input of {_fmt(inp.get('input_dim'))}, hidden units of "
            f"{_fmt(inp.get('hidden_units'))} in {_fmt(inp.get('hidden_layers'))} layers, "
            f"an output of {_fmt(inp.get('output_dim'))}, and {_fmt(inp.get('bytes_per_param'))} "
            f"bytes per parameter")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The first layer is the input size plus one, times the hidden units: "
            f"{_fmt(res['input_dim'])} plus one, times {_fmt(res['hidden_units'])}, "
            f"is {_fmt(res['first_layer_params'])} parameters.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    ind = inp.get("input_dim")
    hid = inp.get("hidden_units")
    layers = inp.get("hidden_layers")
    outd = inp.get("output_dim")
    bpp = inp.get("bytes_per_param")
    further = layers - 1
    further_phrase = "one further hidden layer" if further == 1 else f"{_fmt(further)} further hidden layers"
    return [f"The first layer is {_fmt(ind)} plus one, times {_fmt(hid)}, which is {_fmt(res['first_layer_params'])} parameters.",
            f"With {_fmt(layers)} hidden layers there is {further_phrase} of {_fmt(hid + 1)} times {_fmt(hid)}, which is {_fmt(res['hidden_layer_params'])} parameters.",
            f"The output layer is {_fmt(hid + 1)} times {_fmt(outd)}, which is {_fmt(res['output_layer_params'])} parameters.",
            f"The total is {_fmt(res['first_layer_params'])} plus {_fmt(res['hidden_layer_params'])} plus {_fmt(res['output_layer_params'])}, which is {_fmt(res['total_params'])} parameters, and the memory is {_fmt(res['total_params'])} times {_fmt(bpp)}, over one million forty-eight thousand five hundred seventy-six, which is {_fmt(res['memory_mb'])} megabytes."]

def alt_line(inp, res):
    return (f"The three parts add back to the total: "
            f"{_fmt(res['first_layer_params'] + res['hidden_layer_params'] + res['output_layer_params'])} "
            f"parameters, the same total.")

def alt_agrees(inp, res):
    return res["first_layer_params"] + res["hidden_layer_params"] + res["output_layer_params"] == res["total_params"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"first layer {_fmt(res['first_layer_params'])} parameters",
            f"hidden layers {_fmt(res['hidden_layer_params'])} parameters",
            f"output layer {_fmt(res['output_layer_params'])} parameters",
            f"total {_fmt(res['total_params'])} parameters",
            f"memory {_fmt(res['memory_mb'])} megabytes"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        ind = rng.choice([10, 100, 784, 1000])
        hid = rng.choice([16, 64, 128, 256])
        layers = rng.choice([1, 2, 3, 4])
        outd = rng.choice([2, 10, 100])
        bpp = rng.choice([2, 4, 8])
        first = (ind + 1) * hid
        hidden = (hid + 1) * hid * (layers - 1) if layers > 1 else 0
        outp = (hid + 1) * outd
        if first + hidden + outp > 1000:
            over += 1
    return f"100 seeded networks: {over} with more than one thousand parameters and {100 - over} at or under it."

inputs = {'input_dim': 784, 'hidden_units': 128, 'hidden_layers': 2, 'output_dim': 10, 'bytes_per_param': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

