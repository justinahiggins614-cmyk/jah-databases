"""Demo program for the Change Detection Calculator Database (change-detection-calculator-signature).
Run: python3 demo-change-detection-calculator-signature.py
The calculator computes from the numbers given.
"""
# change-detection-calculator-signature record 1: What A Change Detection Calculator Is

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
    before = inp.get("pixels_before")
    after = inp.get("pixels_after")
    changed = inp.get("changed_pixels")
    scenes = inp.get("scenes")
    if not _is_whole(before) or before < 1 or before > 1000000000:
        return {"error": "The pixels before must be a whole number from one to one billion."}
    if not _is_whole(after) or after < 1 or after > 1000000000:
        return {"error": "The pixels after must be a whole number from one to one billion."}
    if not _is_whole(changed) or changed < 0 or changed > before or changed > after:
        return {"error": "The changed pixels must be a whole number from zero to the smaller of the two pixel counts."}
    if not _is_whole(scenes) or scenes < 1 or scenes > 1000:
        return {"error": "The scenes must be a whole number from one to one thousand."}
    change = _r5(changed / before * 100)
    unchanged = _r5(before - changed)
    cps = _r5(changed / scenes)
    sim = _r5(100 - change)
    return {"pixels_before": int(before), "pixels_after": int(after),
            "changed_pixels": int(changed), "scenes": int(scenes),
            "change_pct": change, "unchanged_pixels": unchanged,
            "change_per_scene": cps, "similarity_pct": sim}
def _inputs_phrase(inp):
    return f"a change detection of {_fmt(inp.get('pixels_before'))} pixels before and {_fmt(inp.get('pixels_after'))} after, {_fmt(inp.get('changed_pixels'))} changed, over {_fmt(inp.get('scenes'))} scenes" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The change is {_fmt(inp.get('changed_pixels'))} over {_fmt(inp.get('pixels_before'))} times one hundred, which is {_fmt(res['change_pct'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The change is {_fmt(inp.get('changed_pixels'))} over {_fmt(inp.get('pixels_before'))} times one hundred, which is {_fmt(res['change_pct'])}." , f"The unchanged pixels are {_fmt(inp.get('pixels_before'))} minus {_fmt(inp.get('changed_pixels'))}, which is {_fmt(res['unchanged_pixels'])}." , f"The change per scene is {_fmt(inp.get('changed_pixels'))} over {_fmt(inp.get('scenes'))}, which is {_fmt(res['change_per_scene'])}." ]
def alt_line(inp, res):
    return f"Check the similarity the other way: the change plus the similarity is {_fmt(_r5(res['change_pct'] + res['similarity_pct']))}, which is one hundred." 
def alt_agrees(inp, res):
    return abs(_r5(res["change_pct"] + res["similarity_pct"]) - 100) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"change {_fmt(res['change_pct'])}", f"unchanged pixels {_fmt(res['unchanged_pixels'])}", f"change per scene {_fmt(res['change_per_scene'])}", f"similarity {_fmt(res['similarity_pct'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        b = rng.randrange(1, 1000001)
        c = rng.randrange(0, b + 1)
        if c / b * 100 > 10:
            over += 1
    return f'100 seeded detections: {over} with a change over ten percent and {100 - over} at or under it.'

inputs = {'pixels_before': 1000000, 'pixels_after': 1000000, 'changed_pixels': 50000, 'scenes': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

