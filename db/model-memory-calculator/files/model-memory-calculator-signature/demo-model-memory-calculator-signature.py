"""Demo program for the Model Memory Calculator Database (model-memory-calculator-signature).
Run: python3 demo-model-memory-calculator-signature.py
The calculator computes from the numbers given.
"""
# model-memory-calculator-signature record 1: What A Model Memory Calculator Is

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
    if not _is_num(v) or v < 1e-06 or v > 100000:
        return {"error": "The parameter count must be a number larger than zero."}
    params_billions = v
    v = inp.get("bytes_per_param")
    if not _is_num(v) or v < 0.5 or v > 8:
        return {"error": "The bytes per parameter must be a number from one half to eight."}
    bytes_per_param = v
    v = inp.get("optimizer_bytes_per_param")
    if not _is_num(v) or v < 0 or v > 16:
        return {"error": "The optimizer bytes per parameter must be a number from zero to sixteen."}
    optimizer_bytes_per_param = v
    v = inp.get("overhead_gb")
    if not _is_num(v) or v < 0 or v > 100000:
        return {"error": "The overhead must be a number zero or larger."}
    overhead_gb = v

    weights_gb = params_billions * bytes_per_param
    optimizer_gb = params_billions * optimizer_bytes_per_param
    total_gb = weights_gb + optimizer_gb + overhead_gb
    weights_mb = weights_gb * 1024.0

    res = {"params_billions": params_billions, "bytes_per_param": bytes_per_param, "optimizer_bytes_per_param": optimizer_bytes_per_param, "overhead_gb": overhead_gb}
    res["weights_gb"] = _r5(weights_gb)
    res["optimizer_gb"] = _r5(optimizer_gb)
    res["total_gb"] = _r5(total_gb)
    res["weights_mb"] = _r5(weights_mb)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("parameter count " + _fmt(res["params_billions"]) + " billions of parameters")
    parts.append("bytes per parameter " + _fmt(res["bytes_per_param"]) + " bytes")
    parts.append("optimizer bytes per parameter " + _fmt(res["optimizer_bytes_per_param"]) + " bytes")
    parts.append("overhead " + _fmt(res["overhead_gb"]) + " gigabytes")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("parameter count " + _fmt(inp.get("params_billions")) + " billions of parameters")
    parts.append("bytes per parameter " + _fmt(inp.get("bytes_per_param")) + " bytes")
    parts.append("optimizer bytes per parameter " + _fmt(inp.get("optimizer_bytes_per_param")) + " bytes")
    parts.append("overhead " + _fmt(inp.get("overhead_gb")) + " gigabytes")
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
    return [f"weights {_fmt(res['weights_gb'])} gigabytes", f"optimizer state {_fmt(res['optimizer_gb'])} gigabytes", f"total memory {_fmt(res['total_gb'])} gigabytes", f"weights {_fmt(res['weights_mb'])} megabytes"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["weights_gb"] > 50:
            over += 1
    return f"100 seeded model memories: {over} with weights over 50 and {100 - over} at or under it."

TABLES = {'params_billions': [0.5, 1, 7, 13, 70, 175], 'bytes_per_param': [1, 2, 4], 'optimizer_bytes_per_param': [0, 8, 12], 'overhead_gb': [0, 1, 2, 10]}

inputs = {'params_billions': 7, 'bytes_per_param': 2, 'optimizer_bytes_per_param': 8, 'overhead_gb': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

