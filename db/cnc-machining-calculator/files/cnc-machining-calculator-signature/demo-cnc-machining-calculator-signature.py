"""Demo program for the CNC Machining Calculator Database (cnc-machining-calculator-signature).
Run: python3 demo-cnc-machining-calculator-signature.py
The calculator computes from the numbers given.
"""
# cnc-machining-calculator-signature record 1: What A CNC Machining Calculator Is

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
    d = inp.get("diameter_mm")
    n = inp.get("spindle_rpm")
    fz = inp.get("feed_per_tooth")
    z = inp.get("teeth")
    ln = inp.get("length_mm")
    if not _is_num(d) or d < 0.01 or d > 1000:
        return {"error": "The diameter must be a number from one hundredth to one thousand millimetres."}
    if not _is_whole(n) or n < 1 or n > 100000:
        return {"error": "The spindle speed must be a whole number from one to one hundred thousand revolutions a minute."}
    if not _is_num(fz) or fz < 0.01 or fz > 10:
        return {"error": "The feed per tooth must be a number from one hundredth to ten millimetres."}
    if not _is_whole(z) or z < 1 or z > 100:
        return {"error": "The teeth must be a whole number from one to one hundred."}
    if not _is_num(ln) or ln < 0.01 or ln > 1000000:
        return {"error": "The length must be a number from one hundredth to one million millimetres."}
    v = _r5(math.pi * d * n / 1000)
    feed = _r5(fz * z * n)
    return {"diameter_mm": d, "spindle_rpm": int(n), "feed_per_tooth": fz, "teeth": int(z), "length_mm": ln,
            "cutting_speed": v,
            "feed_rate": feed,
            "cutting_time": _r5(ln / feed)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('diameter_mm'))} millimetres at {_fmt(inp.get('spindle_rpm'))} revolutions a minute, "
            f"{_fmt(inp.get('feed_per_tooth'))} per tooth over {_fmt(inp.get('teeth'))} teeth")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The cutting speed is pi times {_fmt(inp.get('diameter_mm'))} times "
            f"{_fmt(inp.get('spindle_rpm'))}, over one thousand, which is {_fmt(res['cutting_speed'])} metres a minute.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The cutting speed is pi times {_fmt(inp.get('diameter_mm'))} times {_fmt(inp.get('spindle_rpm'))}, over one thousand, which is {_fmt(res['cutting_speed'])} metres a minute.",
            f"The feed rate is {_fmt(inp.get('feed_per_tooth'))} times {_fmt(inp.get('teeth'))} times {_fmt(inp.get('spindle_rpm'))}, which is {_fmt(res['feed_rate'])} millimetres a minute.",
            f"The cutting time is {_fmt(inp.get('length_mm'))} divided by {_fmt(res['feed_rate'])}, which is {_fmt(res['cutting_time'])} minutes."]

def alt_line(inp, res):
    return ("Work the cutting the other way, by taking the length over the feed rate, "
            "and the cutting time agrees.")

def alt_agrees(inp, res):
    return abs(res["cutting_time"] - float(inp.get("length_mm")) / res["feed_rate"]) < 0.001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"cutting speed {_fmt(res['cutting_speed'])}",
            f"feed rate {_fmt(res['feed_rate'])}",
            f"cutting time {_fmt(res['cutting_time'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = (1 + rng.randrange(100000)) / 100
        n = rng.randrange(1, 100001)
        fz = (1 + rng.randrange(1000)) / 100
        z = rng.randrange(1, 101)
        ln = (1 + rng.randrange(100000000)) / 100
        res = calc_compute({"diameter_mm": d, "spindle_rpm": n, "feed_per_tooth": fz, "teeth": z, "length_mm": ln})
        if "error" not in res and res["cutting_speed"] > 100:
            over += 1
    return f"100 seeded cuts: {over} with a cutting speed over a hundred metres a minute and {100 - over} at or under it."

inputs = {'diameter_mm': 10, 'spindle_rpm': 3000, 'feed_per_tooth': 0.1, 'teeth': 4, 'length_mm': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

