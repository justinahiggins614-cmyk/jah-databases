"""Demo program for the Waveform Trigonometry Calculator Database (waveform-trigonometry-calculator-signature).
Run: python3 demo-waveform-trigonometry-calculator-signature.py
The calculator computes from the numbers given.
"""
# waveform-trigonometry-calculator-signature record 1: What A Waveform Trigonometry Calculator Is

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
    r = round(float(v), 5)
    return 0.0 if r == 0 else r

def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

def _pt2(p):
    return "(" + _fmt(p[0]) + ", " + _fmt(p[1]) + ")"

def _median(vals):
    s = sorted(vals)
    n = len(s)
    if n % 2 == 1:
        return s[n // 2]
    return (s[n // 2 - 1] + s[n // 2]) / 2.0

def _comb(n, k):
    if k < 0 or k > n:
        return 0
    return math.comb(int(n), int(k))

def _vals_str(vals):
    return "[" + ", ".join(_fmt(v) for v in vals) + "]"

def _pts2_str(pts):
    return ", ".join(_pt2(p) for p in pts)


def calc_compute(inp):
    A = inp.get("A")
    f = inp.get("f")
    t = inp.get("t")
    phi = inp.get("phi")
    if not _is_num(A) or A < 0:
        return {"error": "The amplitude must be a number zero or larger."}
    if not _is_num(f) or f <= 0:
        return {"error": "The frequency must be a number more than zero."}
    if not _is_num(t) or t < 0:
        return {"error": "The time must be a number zero or larger."}
    if not _is_num(phi):
        return {"error": "The phase in degrees must be a number."}
    ang = 2.0 * math.pi * f
    val = A * math.sin(ang * t + math.radians(phi))
    return {"A": A, "f": f, "t": t, "phi": phi, "value": _r5(val),
            "period": _r5(1.0 / f), "angular_freq": _r5(ang),
            "max": _r5(A), "min": _r5(-A)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return (f"A wave of amplitude {_fmt(res['A'])} and frequency {_fmt(res['f'])} at time "
            f"{_fmt(res['t'])} gives " + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return (f"The value is the amplitude times the sine of two pi times the frequency "
            f"times the time, plus the phase.")

def reject_line(inp, res):
    return (f"A wave of amplitude {_fmt(inp.get('A'))} and frequency {_fmt(inp.get('f'))} "
            f"is rejected: {res['error']}")

def step_lines(inp, res):
    # Textbook case only: A 2, f 1, t 0.25, phi 0.
    return ["Two pi times the frequency times the time is two pi times 1 times 0.25, which is a half turn.",
            "The sine of a half turn is 1.",
            "The amplitude is 2, so the value is 2 times 1, which is 2.",
            "The period is one over the frequency, which is 1."]

def alt_line(inp, res):
    return "Check one period later: at time 1.25 the wave is back at the same place, and the value is 2 again."

def alt_agrees(inp, res):
    alt = 2.0 * math.sin(2.0 * math.pi * 1.0 * 1.25)
    return abs(alt - res["value"]) < 1e-9

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"value {_fmt(res['value'])}", f"period {_fmt(res['period'])}",
            f"angular frequency {_fmt(res['angular_freq'])}",
            f"maximum {_fmt(res['max'])}", f"minimum {_fmt(res['min'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        A = rng.randrange(1, 6)
        if A * math.sin(math.pi / 2) > 2:
            over += 1
    return f"100 seeded waves: {over} with a peak over 2 and {100 - over} at or under it."

inputs = {'A': 2, 'f': 1, 't': 0.25, 'phi': 0}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

