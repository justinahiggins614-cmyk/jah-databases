"""Demo program for the Nanotechnology Design Engine Database (nanotechnology-design-engine-signature).
Run: python3 demo-nanotechnology-design-engine-signature.py
The calculator computes from the numbers given.
"""
# nanotechnology-design-engine-signature record 1: What A Nanotechnology Design Engine Is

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
    devices = inp.get("devices")
    features = inp.get("features")
    layers = inp.get("layers")
    defects = inp.get("defects")
    if not _is_whole(devices) or devices < 2 or devices > 1000:
        return {"error": "The device count must be a whole number from two to one thousand."}
    if not _is_whole(features) or features < 2 or features > 100000:
        return {"error": "The feature count must be a whole number from two to one hundred thousand."}
    if not _is_whole(layers) or layers < 2 or layers > 100:
        return {"error": "The layer count must be a whole number from two to one hundred."}
    if not _is_whole(defects) or defects < 0 or defects > 10000:
        return {"error": "The defect count must be a whole number from zero to ten thousand."}
    features_per_device = _r5(inp.get("features") / inp.get("devices") if inp.get("devices") > 0 else 0)
    layers_per_device = _r5(inp.get("layers") / inp.get("devices") if inp.get("devices") > 0 else 0)
    defect_rate = _r5(inp.get("defects") / inp.get("features") * 100 if inp.get("features") > 0 else 0)
    total_parts = _r5(inp.get("devices") + inp.get("features"))
    return {"devices": devices, "features": features, "layers": layers, "defects": defects, "features_per_device": features_per_device, "layers_per_device": layers_per_device, "defect_rate": defect_rate, "total_parts": total_parts}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('devices'))}, {_fmt(inp.get('features'))}, {_fmt(inp.get('layers'))}, and {_fmt(inp.get('defects'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The features per device is {_fmt(res['features_per_device'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The features per device are the features over the devices, which is {_fmt(res['features_per_device'])}." , f"The layers per device are the layers over the devices, which is {_fmt(res['layers_per_device'])}." , f"The defect rate is the defects over the features, times one hundred, which is {_fmt(res['defect_rate'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the features per device times the devices gives {_fmt(_r5(res['features_per_device'] * (inp.get('devices'))))} which is the feature count." 
def alt_agrees(inp, res):
    return abs(_r5(res['features_per_device'] * (inp.get('devices'))) - (inp.get('features'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"features per device {_fmt(res['features_per_device'])}", f"layers per device {_fmt(res['layers_per_device'])}", f"defect rate {_fmt(res['defect_rate'])}", f"total parts {_fmt(res['total_parts'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'devices': rng.randrange(2, 1001), 'features': rng.randrange(2, 100001), 'layers': rng.randrange(2, 101), 'defects': rng.randrange(0, 10001)}
        res = calc_compute(vs)
        if "error" not in res and res["features_per_device"] > 500.0:
            over += 1
    return f'100 seeded sets: {over} have a features per device above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'devices': 100, 'features': 50000, 'layers': 10, 'defects': 500}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

