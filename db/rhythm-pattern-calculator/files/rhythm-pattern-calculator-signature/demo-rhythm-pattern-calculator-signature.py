"""Demo program for the Rhythm Pattern Calculator Database (rhythm-pattern-calculator-signature).
Run: python3 demo-rhythm-pattern-calculator-signature.py
The calculator computes from the numbers given.
"""
# rhythm-pattern-calculator-signature record 1: What A Rhythm Pattern Calculator Is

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

def _fdiv(a, b):
    return a // b

def _pow(a, b):
    return pow(a, b)

def _isqrt(n):
    return math.isqrt(n)

def _sind(d):
    return math.sin(math.radians(d))

def _cosd(d):
    return math.cos(math.radians(d))

def _ceil_log2(n):
    return (n - 1).bit_length() if n > 1 else 0

def calc_compute(inp):
    tempo = inp.get("tempo")
    if not _is_whole(tempo) or tempo < 0 or tempo > 300:
        return {"error": "The tempo in beats per minute must be a whole number from zero to three hundred."}
    tempo = int(tempo)
    beats = inp.get("beats")
    if not _is_whole(beats) or beats < 1 or beats > 100:
        return {"error": "The beats per bar must be a whole number from one to one hundred."}
    beats = int(beats)
    bars = inp.get("bars")
    if not _is_whole(bars) or bars < 1 or bars > 1000:
        return {"error": "The bars must be a whole number from one to one thousand."}
    bars = int(bars)
    total_beats = beats * bars
    duration_seconds = _r5(total_beats * 60 / tempo) if tempo > 0 else 0.0
    beats_per_minute = tempo
    seconds_per_beat = _r5(60 / tempo) if tempo > 0 else 0.0
    return {"tempo": tempo, "beats": beats, "bars": bars, "total_beats": total_beats, "duration_seconds": duration_seconds, "beats_per_minute": beats_per_minute, "seconds_per_beat": seconds_per_beat}

def _inputs_phrase(inp):
    return f"tempo {_fmt(inp.get('tempo'))} beats per minute, {_fmt(inp.get('beats'))} beats per bar, {_fmt(inp.get('bars'))} bars"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return f"The total beats are {_fmt(inp.get('beats'))} times {_fmt(inp.get('bars'))}, which is {_fmt(res['total_beats'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The total beats are {_fmt(inp.get('beats'))} times {_fmt(inp.get('bars'))}, which is {_fmt(res['total_beats'])}.",
            f"The duration is the total beats times sixty over the tempo, which is {_fmt(res['duration_seconds'])} seconds.",
            f"The seconds per beat are sixty over the tempo, which is {_fmt(res['seconds_per_beat'])}."]

def alt_line(inp, res):
    return f"Work it again from the duration: the total beats times the seconds per beat are {_fmt(res['duration_seconds'])} seconds."

def alt_agrees(inp, res):
    return _r5(int(inp.get("beats")) * int(inp.get("bars")) * 60 / int(inp.get("tempo"))) == res["duration_seconds"] if int(inp.get("tempo")) > 0 else res["duration_seconds"] == 0.0

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"total beats {_fmt(res['total_beats'])}",
            f"duration in seconds {_fmt(res['duration_seconds'])}",
            f"beats per minute {_fmt(res['beats_per_minute'])}",
            f"seconds per beat {_fmt(res['seconds_per_beat'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        t = rng.randrange(60, 181)
        b = rng.randrange(1, 9)
        if b * 8 * 60 / t > 10:
            over += 1
    return f"100 seeded patterns: {over} over ten seconds and {100 - over} at or under it."

inputs = {'tempo': 120, 'beats': 4, 'bars': 8}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

