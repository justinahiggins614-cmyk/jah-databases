"""Demo program for the GPU VRAM Calculator Database (gpu-vram-calculator-signature).
Run: python3 demo-gpu-vram-calculator-signature.py
The calculator computes from the numbers given.
"""
# gpu-vram-calculator-signature record 1: What A GPU VRAM Calculator Is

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

def _sci(v):
    return f"{float(v):.3e}"

def _sci17(v):
    # 17 significant digits, exponent unpadded to match JS toExponential(16);
    # round-trips the exact double, so an equation string is exactly
    # recomputable from its printed inputs. Negative zero is normalised to
    # positive zero: JS toExponential(-0) prints no minus sign, while Python
    # %-formatting does, so the two sides must agree on "+0" here.
    if float(v) == 0:
        v = 0.0
    s = f"{float(v):.16e}"
    return s.replace("e+0", "e+").replace("e-0", "e-")

def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

def _is_whole(v):
    return _is_num(v) and float(v) == int(v)


def calc_compute(inp):
    v = inp.get("params_billions")
    if not _is_num(v) or v < 1e-06 or v > 10000:
        return {"error": "The parameter count must be a number larger than zero."}
    params_billions = v
    v = inp.get("bytes_per_param")
    if not _is_num(v) or v < 0.5 or v > 8:
        return {"error": "The bytes per parameter must be a number from one half to eight."}
    bytes_per_param = v
    v = inp.get("batch")
    if not _is_whole(v) or v < 1 or v > 1024:
        return {"error": "The batch size must be a whole number from one to one thousand and twenty-four."}
    batch = int(v)
    v = inp.get("seq_len")
    if not _is_whole(v) or v < 1 or v > 1000000:
        return {"error": "The sequence length must be a whole number from one to one million."}
    seq_len = int(v)
    v = inp.get("layers")
    if not _is_whole(v) or v < 1 or v > 200:
        return {"error": "The layer count must be a whole number from one to two hundred."}
    layers = int(v)
    v = inp.get("hidden_size")
    if not _is_whole(v) or v < 1 or v > 65536:
        return {"error": "The hidden size must be a whole number from one to sixty-five thousand five hundred and thirty-six."}
    hidden_size = int(v)
    v = inp.get("training")
    if not _is_whole(v) or v < 0 or v > 1:
        return {"error": "The training flag must be zero for inference or one for training."}
    training = int(v)

    weights_gb = params_billions * bytes_per_param
    gradients_gb = params_billions * bytes_per_param if training == 1 else 0.0
    master_gb = params_billions * 4.0 if training == 1 else 0.0
    optimizer_gb = params_billions * 8.0 if training == 1 else 0.0
    activations_gb = batch * seq_len * layers * hidden_size * 17.0 * bytes_per_param / 1000000000.0
    total_gb = weights_gb + gradients_gb + master_gb + optimizer_gb + activations_gb

    res = {"params_billions": params_billions, "bytes_per_param": bytes_per_param, "batch": batch, "seq_len": seq_len, "layers": layers, "hidden_size": hidden_size, "training": training}
    res["weights_gb"] = _r5(weights_gb)
    res["gradients_gb"] = _r5(gradients_gb)
    res["master_gb"] = _r5(master_gb)
    res["optimizer_gb"] = _r5(optimizer_gb)
    res["activations_gb"] = _r5(activations_gb)
    res["total_gb"] = _r5(total_gb)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("parameter count " + _fmt(res["params_billions"]) + " billions of parameters")
    parts.append("bytes per parameter " + _fmt(res["bytes_per_param"]) + " bytes")
    parts.append("batch size " + _fmt(res["batch"]) + " sequences")
    parts.append("sequence length " + _fmt(res["seq_len"]) + " tokens")
    parts.append("layer count " + _fmt(res["layers"]) + " layers")
    parts.append("hidden size " + _fmt(res["hidden_size"]) + " units")
    parts.append("training flag " + _fmt(res["training"]) + " zero for inference, one for training")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("parameter count " + _fmt(inp.get("params_billions")) + " billions of parameters")
    parts.append("bytes per parameter " + _fmt(inp.get("bytes_per_param")) + " bytes")
    parts.append("batch size " + _fmt(inp.get("batch")) + " sequences")
    parts.append("sequence length " + _fmt(inp.get("seq_len")) + " tokens")
    parts.append("layer count " + _fmt(inp.get("layers")) + " layers")
    parts.append("hidden size " + _fmt(inp.get("hidden_size")) + " units")
    parts.append("training flag " + _fmt(inp.get("training")) + " zero for inference, one for training")
    return ", ".join(parts)

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("With " + _inphrase(res) + ", the calculator gives " +
            ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("Working those inputs through the rule in the math proof gives " +
            ", ".join(segments(res)) + ".")

def reject_line(inp, res):
    return ("With " + _inphrase_inp(inp) + ", the input is rejected: " + res["error"])

def step_lines(inp, res):
    return ["First, take the inputs as given and check each one against its allowed range.",
            "Next, work the inputs through the rule in the math proof, one step at a time.",
            "The first answer is " + segments(res)[0] + ".",
            "The remaining answers follow the same rule: " + ", ".join(segments(res)[1:]) + "."]

def alt_line(inp, res):
    return ("Running the same inputs through the calculator a second time gives " +
            segments(res)[0] + ", the same first answer.")

def alt_agrees(inp, res):
    return calc_compute(inp) == res

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"weights {_fmt(res['weights_gb'])} gigabytes", f"gradients {_fmt(res['gradients_gb'])} gigabytes", f"master weights {_fmt(res['master_gb'])} gigabytes", f"optimizer state {_fmt(res['optimizer_gb'])} gigabytes", f"activations {_fmt(res['activations_gb'])} gigabytes", f"total memory {_fmt(res['total_gb'])} gigabytes"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["weights_gb"] > 50:
            over += 1
    return f"100 seeded gpu vram calculators: {over} with weights over 50 and {100 - over} at or under it."

TABLES = {'params_billions': [0.5, 1, 7, 13, 70, 175], 'bytes_per_param': [1, 2, 4], 'batch': [1, 2, 4, 8], 'seq_len': [512, 1024, 2048, 4096], 'layers': [12, 24, 32, 48], 'hidden_size': [1024, 2048, 4096, 8192], 'training': [0, 1]}

inputs = {'params_billions': 7, 'bytes_per_param': 2, 'batch': 1, 'seq_len': 2048, 'layers': 32, 'hidden_size': 4096, 'training': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

