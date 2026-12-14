"""Demo program for the Traffic Signal Timing Calculator Database (traffic-signal-timing-calculator-signature).
Run: python3 demo-traffic-signal-timing-calculator-signature.py
The calculator computes from the numbers given.
"""
# traffic-signal-timing-calculator-signature record 1: What A Traffic Signal Timing Calculator Is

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
    c = inp.get("cycle_seconds")
    g = inp.get("green_seconds")
    ln = inp.get("lanes")
    if not _is_whole(c) or c < 30 or c > 300:
        return {"error": "The cycle must be a whole number from thirty to three hundred seconds."}
    if not _is_whole(g) or g < 1 or g > 300:
        return {"error": "The green time must be a whole number from one to three hundred seconds."}
    if g > c:
        return {"error": "The green time cannot be longer than the cycle."}
    if not _is_whole(ln) or ln < 1 or ln > 100:
        return {"error": "The lanes must be a whole number from one to one hundred."}
    return {"cycle_seconds": int(c), "green_seconds": int(g), "lanes": int(ln),
            "green_ratio": _r5(g / c * 100),
            "red_seconds": c - g,
            "cycles_per_hour": _r5(3600 / c)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('cycle_seconds'))} second cycle with {_fmt(inp.get('green_seconds'))} green "
            f"over {_fmt(inp.get('lanes'))} lanes")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The green ratio is {_fmt(inp.get('green_seconds'))} green over "
            f"{_fmt(inp.get('cycle_seconds'))} cycle, times one hundred, which is {_fmt(res['green_ratio'])} percent.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The green ratio is {_fmt(inp.get('green_seconds'))} green over {_fmt(inp.get('cycle_seconds'))} cycle, times one hundred, which is {_fmt(res['green_ratio'])} percent.",
            f"The red time is {_fmt(inp.get('cycle_seconds'))} minus {_fmt(inp.get('green_seconds'))}, which is {_fmt(res['red_seconds'])} seconds.",
            f"The cycles per hour are thirty-six hundred divided by {_fmt(inp.get('cycle_seconds'))}, which is {_fmt(res['cycles_per_hour'])}."]

def alt_line(inp, res):
    return ("Work the signal the other way, by adding the green time to the red time, "
            "and the sum agrees with the cycle exactly.")

def alt_agrees(inp, res):
    return res["red_seconds"] + int(inp.get("green_seconds")) == int(inp.get("cycle_seconds"))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"green ratio {_fmt(res['green_ratio'])}",
            f"red time {_fmt(res['red_seconds'])}",
            f"cycles per hour {_fmt(res['cycles_per_hour'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        c = rng.randrange(30, 301)
        g = rng.randrange(1, c + 1)
        ln = rng.randrange(1, 101)
        res = calc_compute({"cycle_seconds": c, "green_seconds": g, "lanes": ln})
        if "error" not in res and res["green_ratio"] > 60:
            over += 1
    return f"100 seeded signals: {over} with a green ratio over sixty percent and {100 - over} at or under it."

inputs = {'cycle_seconds': 90, 'green_seconds': 45, 'lanes': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

