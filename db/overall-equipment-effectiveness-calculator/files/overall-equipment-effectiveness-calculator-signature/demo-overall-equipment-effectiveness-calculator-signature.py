"""Demo program for the Overall Equipment Effectiveness Calculator Database (overall-equipment-effectiveness-calculator-signature).
Run: python3 demo-overall-equipment-effectiveness-calculator-signature.py
The calculator computes from the numbers given.
"""
# overall-equipment-effectiveness-calculator-signature record 1: What An Overall Equipment Effectiveness Calculator Is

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
    m = inp.get("available_minutes")
    a = inp.get("availability")
    p = inp.get("performance")
    q = inp.get("quality")
    if not _is_whole(m) or m < 1 or m > 100000:
        return {"error": "The minutes available must be a whole number from one to one hundred thousand."}
    if not _is_num(a) or a < 0 or a > 100:
        return {"error": "The availability must be a number from zero to one hundred."}
    if not _is_num(p) or p < 0 or p > 100:
        return {"error": "The performance must be a number from zero to one hundred."}
    if not _is_num(q) or q < 0 or q > 100:
        return {"error": "The quality must be a number from zero to one hundred."}
    oee = _r5(a * p * q / 10000)
    eff = _r5(m * oee / 100)
    return {"available_minutes": int(m), "availability": a, "performance": p, "quality": q,
            "oee": oee, "effective_minutes": eff,
            "loss_minutes": _r5(m - eff)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('available_minutes'))} minutes at {_fmt(inp.get('availability'))}, "
            f"{_fmt(inp.get('performance'))}, and {_fmt(inp.get('quality'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The effectiveness is {_fmt(inp.get('availability'))} times {_fmt(inp.get('performance'))} "
            f"times {_fmt(inp.get('quality'))} divided by ten thousand, which is {_fmt(res['oee'])} percent.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The effectiveness is {_fmt(inp.get('availability'))} times {_fmt(inp.get('performance'))} times {_fmt(inp.get('quality'))} divided by ten thousand, which is {_fmt(res['oee'])} percent.",
            f"The effective minutes are {_fmt(inp.get('available_minutes'))} times {_fmt(res['oee'])} over one hundred, which is {_fmt(res['effective_minutes'])}.",
            f"The lost minutes are {_fmt(inp.get('available_minutes'))} minus {_fmt(res['effective_minutes'])}, which is {_fmt(res['loss_minutes'])}."]

def alt_line(inp, res):
    return ("Work the minutes the other way, by adding the effective minutes to the lost "
            "minutes, and the sum agrees with the minutes available.")

def alt_agrees(inp, res):
    return abs(res["effective_minutes"] + res["loss_minutes"] - int(inp.get("available_minutes"))) < 0.001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"effectiveness {_fmt(res['oee'])}",
            f"effective minutes {_fmt(res['effective_minutes'])}",
            f"lost minutes {_fmt(res['loss_minutes'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        m = rng.randrange(1, 100001)
        a = rng.randrange(0, 10001) / 100
        p = rng.randrange(0, 10001) / 100
        q = rng.randrange(0, 10001) / 100
        res = calc_compute({"available_minutes": m, "availability": a, "performance": p, "quality": q})
        if "error" not in res and res["oee"] > 80:
            over += 1
    return f"100 seeded machines: {over} with effectiveness over eighty and {100 - over} at or under it."

inputs = {'available_minutes': 480, 'availability': 90, 'performance': 95, 'quality': 99}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

