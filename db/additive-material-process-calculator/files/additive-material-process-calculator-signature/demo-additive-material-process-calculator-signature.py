"""Demo program for the Additive Material Process Calculator Database (additive-material-process-calculator-signature).
Run: python3 demo-additive-material-process-calculator-signature.py
The calculator computes from the numbers given.
"""
# additive-material-process-calculator-signature record 1: What An Additive Material Process Calculator Is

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
    layer_um = inp.get("layer_um")
    if not _is_whole(layer_um) or layer_um < 10 or layer_um > 1000:
        return {"error": "The layer height must be a whole number from ten to one thousand."}
    layers = inp.get("layers")
    if not _is_whole(layers) or layers < 10 or layers > 10000:
        return {"error": "The layers must be a whole number from ten to ten thousand."}
    speed = inp.get("speed")
    if not _is_whole(speed) or speed < 1 or speed > 1000:
        return {"error": "The print speed must be a whole number from one to one thousand."}
    width = inp.get("width")
    if not _is_num(width) or width < 0.1 or width > 100:
        return {"error": "The width must be a number from one tenth to one hundred."}
    height = _r5(layer_um * layers / 1000)
    time_s = _r5(layers * width / speed)
    volume = _r5(height * width * width)
    rate = _r5(volume / time_s)
    return {"layer_um": int(layer_um), "layers": int(layers), "speed": int(speed), "width": width, "height": height, "time_s": time_s, "volume": volume, "rate": rate}
def _inputs_phrase(inp):
    return f"a additive material process calculator with layer height {_fmt(inp.get('layer_um'))} micrometres, layers {_fmt(inp.get('layers'))} layers, print speed {_fmt(inp.get('speed'))} millimetres per second and width {_fmt(inp.get('width'))} millimetres"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The build height is the layer height times the layers over one thousand, which is {_fmt(res['height'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The build height is the layer height times the layers over one thousand, which is {_fmt(res['height'])}.", f"The build time is the layers times the width over the print speed, which is {_fmt(res['time_s'])}.", f"The build volume is the build height times the width times the width, which is {_fmt(res['volume'])}."]
def alt_line(inp, res):
    return f"Check the build rate the other way: the build volume over the build time, which is {_fmt(_r5(res['volume'] / res['time_s']))}."
def alt_agrees(inp, res):
    return abs(res['rate'] - (_r5(res['volume'] / res['time_s']))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"build height {_fmt(res['height'])}", f"build time {_fmt(res['time_s'])}", f"build volume {_fmt(res['volume'])}", f"build rate {_fmt(res['rate'])}"]
def seeded_hundred():
    rng = random.Random(1392)
    over = 0
    for _ in range(100):
        layer_um = rng.randrange(10, 1001)
        layers = rng.randrange(10, 10001)
        speed = rng.randrange(1, 1001)
        width = rng.randrange(10, 10001) / 100
        s = calc_compute({'layer_um': layer_um, 'layers': layers, 'speed': speed, 'width': width})
        if s['height'] > 5:
            over += 1
    return f'100 seeded additive material process calculators: {over} with build height over five and {100 - over} at or under it.'

inputs = {'layer_um': 100, 'layers': 100, 'speed': 50, 'width': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

