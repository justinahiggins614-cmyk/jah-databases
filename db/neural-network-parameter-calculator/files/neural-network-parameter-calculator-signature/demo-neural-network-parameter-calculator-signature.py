"""Demo program for the Neural Network Parameter Calculator Database (neural-network-parameter-calculator-signature).
Run: python3 demo-neural-network-parameter-calculator-signature.py
The calculator computes from the numbers given.
"""
# neural-network-parameter-calculator-signature record 1: What A Neural Network Parameter Calculator Is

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

def _snap(v):
    # Snap a value within 1e-9 relative of a whole number to that whole
    # number (one-ulp log divergence between Python and Node, e.g. an
    # entropy of exactly one bit, must not straddle a rounding boundary).
    r = round(float(v))
    if abs(float(v) - r) <= 1e-9 * max(1.0, abs(r)):
        return float(r)
    return float(v)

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

def segments(res):
    out = []
    for label, key, unit in SEGMENTS:
        s = label + " " + _fmt(res[key])
        if unit:
            s += " " + unit
        out.append(s)
    return out

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return _describe(inp) + ", gives " + ", ".join(segments(res)) + "."

def reject_line(inp, res):
    return _describe(inp) + ", is rejected: " + res["error"]

def focus_value(res, key):
    return _fmt(res.get(key))

def _seeded100(make_inputs, check, label, over_phrase, under_phrase):
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = make_inputs(rng)
        res = calc_compute(inp)
        if "error" not in res and check(inp, res):
            over += 1
    return f"100 seeded {label}: {over} {over_phrase} and {100 - over} {under_phrase}."


SEGMENTS = [("first layer", "first_layer_params", "parameters"),
            ("hidden layers", "hidden_layer_params", "parameters"),
            ("output layer", "output_layer_params", "parameters"),
            ("total", "total_params", "parameters"),
            ("memory", "memory_mb", "megabytes")]

def _describe(inp):
    return ("A network with an input of " + _fmt(inp.get("input_dim")) +
            ", hidden units of " + _fmt(inp.get("hidden_units")) + " in " +
            _fmt(inp.get("hidden_layers")) + " layers, an output of " +
            _fmt(inp.get("output_dim")) + ", and " +
            _fmt(inp.get("bytes_per_param")) + " bytes per parameter")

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

def record_equation(inp, res):
    return ("The first layer is the input size plus one, times the hidden units: " +
            _fmt(res["input_dim"]) + " plus one, times " + _fmt(res["hidden_units"]) +
            ", is " + _fmt(res["first_layer_params"]) + " parameters.")

def step_lines(inp, res):
    return ["A network with an input of 784 and 128 hidden units has a first layer of 785 times 128, which is 100480 parameters.",
            "With 2 hidden layers there is one further hidden layer of 129 times 128, which is 16512 parameters.",
            "The output layer is 129 times 10, which is 1290 parameters.",
            "The total is 100480 plus 16512 plus 1290, which is 118282, and the memory is 118282 times 4, over 1048576, which is 0.45121 megabytes."]

def alt_line(inp, res):
    return ("The three parts add back to the total: " +
            _fmt(res["first_layer_params"] + res["hidden_layer_params"] + res["output_layer_params"]) +
            " parameters, the same total.")

def alt_agrees(inp, res):
    return res["first_layer_params"] + res["hidden_layer_params"] + res["output_layer_params"] == res["total_params"]

def seeded_hundred():
    return _seeded100(
        lambda rng: {"input_dim": rng.choice([10, 100, 784, 1000]),
                     "hidden_units": rng.choice([16, 64, 128, 256]),
                     "hidden_layers": rng.choice([1, 2, 3, 4]),
                     "output_dim": rng.choice([2, 10, 100]),
                     "bytes_per_param": rng.choice([2, 4, 8])},
        lambda inp, res: res["total_params"] > 1000,
        "networks", "with more than one thousand parameters", "at or under it")

inputs = {'input_dim': 784, 'hidden_units': 128, 'hidden_layers': 2, 'output_dim': 10, 'bytes_per_param': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

