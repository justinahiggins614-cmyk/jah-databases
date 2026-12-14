"""Demo program for the Mathematical Classification Calculator Database (mathematical-classification-calculator-signature).
Run: python3 demo-mathematical-classification-calculator-signature.py
The calculator computes from the numbers given.
"""
# mathematical-classification-calculator-signature record 1: What A Mathematical Classification Calculator Is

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
    objects = inp.get("objects")
    classes = inp.get("classes")
    features = inp.get("features")
    if not _is_whole(objects) or objects < 1 or objects > 10000:
        return {"error": "The objects must be a whole number from one to ten thousand."}
    if not _is_whole(classes) or classes < 1 or classes > 1000:
        return {"error": "The classes must be a whole number from one to one thousand."}
    if not _is_whole(features) or features < 1 or features > 100:
        return {"error": "The features must be a whole number from one to one hundred."}
    objects_per_class = _r5(objects / classes)
    features_per_object = _r5(features * objects / 1000)
    total_features = _r5(objects * features)
    classification_rate = _r5(classes / objects * 100)
    return {"objects": int(objects), "classes": int(classes), "features": int(features), "objects_per_class": objects_per_class, "features_per_object": features_per_object, "total_features": total_features, "classification_rate": classification_rate}
def _inputs_phrase(inp):
    return f"A mathematical classification calculator with objects {_fmt(inp.get('objects'))}, classes {_fmt(inp.get('classes'))}, features {_fmt(inp.get('features'))}"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The objects per class are {_fmt(inp.get('objects'))} over {_fmt(inp.get('classes'))}, which is {_fmt(res['objects_per_class'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The objects per class are {_fmt(inp.get('objects'))} over {_fmt(inp.get('classes'))}, which is {_fmt(res['objects_per_class'])}.", f"The features per object are {_fmt(inp.get('features'))} times {_fmt(inp.get('objects'))} over one thousand, which is {_fmt(res['features_per_object'])}.", f"The total features are {_fmt(inp.get('objects'))} times {_fmt(inp.get('features'))}, which is {_fmt(res['total_features'])}."]
def alt_line(inp, res):
    return f"Check the objects per class the other way: the objects over the classes is {_fmt(_r5(res['objects'] / res['classes']))}, which is the objects per class."
def alt_agrees(inp, res):
    return abs(res['objects_per_class'] - (res['objects'] / res['classes'])) <= 0.00001 * max(1, abs(res['objects_per_class']))
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"objects per class {_fmt(res['objects_per_class'])}", f"features per object {_fmt(res['features_per_object'])}", f"total features {_fmt(res['total_features'])}", f"classification rate {_fmt(res['classification_rate'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"objects": rng.randrange(1, 10001), "classes": rng.randrange(1, 1001), "features": rng.randrange(1, 101)}
        res = calc_compute(inp)
        if "error" not in res and res['objects_per_class'] > 20:
            over += 1
    return f'100 seeded mathematical classification calculators: {over} with objects per class over 20 and {100 - over} at or under it.'

inputs = {'objects': 500, 'classes': 24, 'features': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

