"""Demo program for the Additive Manufacturing Calculator Database (additive-manufacturing-calculator-signature).
Run: python3 demo-additive-manufacturing-calculator-signature.py
The calculator computes from the numbers given.
"""
# additive-manufacturing-calculator-signature record 1: What An Additive Manufacturing Calculator Is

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
    # values raise honestly instead of flooring infinity.
    # NOTE: floor(x*100000+0.5) is NOT Math.round once x*100000 reaches
    # 2**52: the scaled value is then an exact integer, and adding 0.5
    # rounds it up by ties-to-even, so Python would overshoot JS by one
    # unit in the last place (caught by the wave-106 probe on a difficulty
    # of 2**55 hashes). Compare the fraction instead.
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    m = float(v) * 100000
    fl = math.floor(m)
    r = (fl if (m - fl) < 0.5 else math.ceil(m)) / 100000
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
    h = inp.get("height_mm")
    layer = inp.get("layer_mm")
    t = inp.get("time_per_layer")
    if not _is_num(h) or h < 0.01 or h > 10000:
        return {"error": "The height must be a number from one hundredth to ten thousand millimetres."}
    if not _is_num(layer) or layer < 0.01 or layer > 10:
        return {"error": "The layer thickness must be a number from one hundredth to ten millimetres."}
    if not _is_num(t) or t < 0.01 or t > 1000000:
        return {"error": "The time per layer must be a number from one hundredth to one million seconds."}
    layers = math.ceil(h / layer)
    return {"height_mm": h, "layer_mm": layer, "time_per_layer": t,
            "layers": layers,
            "print_time_hours": _r5(layers * t / 3600),
            "printed_height": _r5(layers * layer)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('height_mm'))} millimetres high at {_fmt(inp.get('layer_mm'))} a layer, "
            f"{_fmt(inp.get('time_per_layer'))} seconds a layer")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The layers are {_fmt(inp.get('height_mm'))} over {_fmt(inp.get('layer_mm'))}, rounded up, "
            f"which is {_fmt(res['layers'])} layers.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The layers are {_fmt(inp.get('height_mm'))} over {_fmt(inp.get('layer_mm'))}, rounded up, which is {_fmt(res['layers'])} layers.",
            f"The print time is {_fmt(res['layers'])} layers times {_fmt(inp.get('time_per_layer'))} seconds, over thirty-six hundred, which is {_fmt(res['print_time_hours'])} hours.",
            f"The printed height is {_fmt(res['layers'])} layers times {_fmt(inp.get('layer_mm'))}, which is {_fmt(res['printed_height'])} millimetres."]

def alt_line(inp, res):
    return ("Work the print the other way, by taking the layers times the layer thickness, "
            "and the printed height agrees.")

def alt_agrees(inp, res):
    return abs(res["printed_height"] - res["layers"] * float(inp.get("layer_mm"))) < 0.001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"layers {_fmt(res['layers'])}",
            f"print time {_fmt(res['print_time_hours'])}",
            f"printed height {_fmt(res['printed_height'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        h = (1 + rng.randrange(1000000)) / 100
        layer = (1 + rng.randrange(1000)) / 100
        t = (1 + rng.randrange(100000000)) / 100
        res = calc_compute({"height_mm": h, "layer_mm": layer, "time_per_layer": t})
        if "error" not in res and res["print_time_hours"] > 10:
            over += 1
    return f"100 seeded prints: {over} with a print time over ten hours and {100 - over} at or under it."

inputs = {'height_mm': 50, 'layer_mm': 0.2, 'time_per_layer': 30}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

