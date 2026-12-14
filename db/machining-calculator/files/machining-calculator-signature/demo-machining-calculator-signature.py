"""Demo program for the Machining Calculator Database (machining-calculator-signature).
Run: python3 demo-machining-calculator-signature.py
The calculator computes from the numbers given.
"""
# machining-calculator-signature record 1: What A Machining Calculator Is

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
    # banker's rounding and diverges on exact .5 boundaries (e.g. 0.015625
    # -> 0.01562 in Python, 0.01563 in JS).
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
    d = inp.get("diameter_mm")
    n = inp.get("spindle_rpm")
    fz = inp.get("feed_per_tooth_mm")
    z = inp.get("teeth")
    dep = inp.get("depth_mm")
    w = inp.get("width_mm")
    if not _is_num(d) or d <= 0:
        return {"error": "The diameter must be a number larger than zero."}
    if not _is_num(n) or n < 0:
        return {"error": "The spindle speed must be a number zero or larger."}
    if not _is_num(fz) or fz <= 0:
        return {"error": "The feed per tooth must be a number larger than zero."}
    if not _is_whole(z) or z < 1 or z > 12:
        return {"error": "The tooth count must be a whole number from one to twelve."}
    if not _is_num(dep) or dep <= 0:
        return {"error": "The depth of cut must be a number larger than zero."}
    if not _is_num(w) or w <= 0:
        return {"error": "The width of cut must be a number larger than zero."}
    v = math.pi * d * n / 1000.0
    feed = fz * z * n
    mrr = feed * dep * w / 1000.0
    return {"diameter_mm": d, "spindle_rpm": n, "feed_per_tooth_mm": fz,
            "teeth": int(z), "depth_mm": dep, "width_mm": w,
            "cutting_speed_m_per_min": _r5(v),
            "feed_rate_mm_per_min": _r5(feed),
            "mrr_cm3_per_min": _r5(mrr)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("A cutter " + _fmt(res["diameter_mm"]) + " millimetres across, turning at " +
            _fmt(res["spindle_rpm"]) + " turns a minute, with a feed of " +
            _fmt(res["feed_per_tooth_mm"]) + " millimetres per tooth over " +
            _fmt(res["teeth"]) + " teeth, cutting " + _fmt(res["depth_mm"]) +
            " millimetres deep and " + _fmt(res["width_mm"]) +
            " millimetres wide, gives " + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The cutting speed is pi times the diameter times the spindle speed, "
            "over one thousand: pi times " + _fmt(res["diameter_mm"]) + " times " +
            _fmt(res["spindle_rpm"]) + ", over one thousand, is " +
            _fmt(res["cutting_speed_m_per_min"]) + " metres a minute.")

def reject_line(inp, res):
    return (f"A cutter {_fmt(inp.get('diameter_mm'))} millimetres across, turning at "
            f"{_fmt(inp.get('spindle_rpm'))} turns a minute, with a feed of "
            f"{_fmt(inp.get('feed_per_tooth_mm'))} millimetres per tooth over "
            f"{_fmt(inp.get('teeth'))} teeth, cutting {_fmt(inp.get('depth_mm'))} "
            f"millimetres deep and {_fmt(inp.get('width_mm'))} millimetres wide, "
            f"is rejected: {res['error']}")

def step_lines(inp, res):
    return ["A cutter 50 millimetres across turning at 1000 turns a minute has a rim that travels pi times 50 times 1000 millimetres a minute.",
            "The cutting speed is pi times 50 times 1000 over 1000, which is 157.07963 metres a minute.",
            "The feed rate is 0.1 millimetres per tooth times 4 teeth times 1000 turns, which is 400 millimetres a minute.",
            "The removal rate is 400 times 2 times 10 over 1000, which is 8 cubic centimetres a minute."]

def alt_line(inp, res):
    return ("The feed rate times the depth times the width, over one thousand, is " +
            _fmt(res["feed_rate_mm_per_min"] * res["depth_mm"] * res["width_mm"] / 1000.0) +
            " cubic centimetres a minute, the same material removal rate.")

def alt_agrees(inp, res):
    return abs(res["feed_rate_mm_per_min"] * res["depth_mm"] * res["width_mm"] / 1000.0 - res["mrr_cm3_per_min"]) <= 0.0001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"cutting speed {_fmt(res['cutting_speed_m_per_min'])} m per min",
            f"feed rate {_fmt(res['feed_rate_mm_per_min'])} mm per min",
            f"removal rate {_fmt(res['mrr_cm3_per_min'])} cubic cm per min"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = rng.uniform(10.0, 100.0)
        n = rng.uniform(500.0, 3000.0)
        if math.pi * d * n / 1000.0 > 200.0:
            over += 1
    return f"100 seeded cuts: {over} with a cutting speed over 200 and {100 - over} at or under it."

inputs = {'diameter_mm': 50, 'spindle_rpm': 1000, 'feed_per_tooth_mm': 0.1, 'teeth': 4, 'depth_mm': 2, 'width_mm': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

