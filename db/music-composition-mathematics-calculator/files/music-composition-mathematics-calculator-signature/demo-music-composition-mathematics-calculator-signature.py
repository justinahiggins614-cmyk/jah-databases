"""Demo program for the Music Composition Mathematics Calculator Database (music-composition-mathematics-calculator-signature).
Run: python3 demo-music-composition-mathematics-calculator-signature.py
The calculator computes from the numbers given.
"""
# music-composition-mathematics-calculator-signature record 1: What A Music Composition Mathematics Calculator Is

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
    notes = inp.get("notes")
    if not _is_whole(notes) or notes < 0 or notes > 10000:
        return {"error": "The notes must be a whole number from zero to ten thousand."}
    notes = int(notes)
    beats_per_bar = inp.get("beats_per_bar")
    if not _is_whole(beats_per_bar) or beats_per_bar < 1 or beats_per_bar > 100:
        return {"error": "The beats per bar must be a whole number from one to one hundred."}
    beats_per_bar = int(beats_per_bar)
    bars = inp.get("bars")
    if not _is_whole(bars) or bars < 1 or bars > 1000:
        return {"error": "The bars must be a whole number from one to one thousand."}
    bars = int(bars)
    total_beats = beats_per_bar * bars
    notes_per_beat = _r5(notes / total_beats)
    notes_per_bar = _r5(notes / bars)
    beats_per_note = _r5(total_beats / notes) if notes > 0 else 0.0
    return {"notes": notes, "beats_per_bar": beats_per_bar, "bars": bars, "total_beats": total_beats, "notes_per_beat": notes_per_beat, "notes_per_bar": notes_per_bar, "beats_per_note": beats_per_note}

def _inputs_phrase(inp):
    return f"{_fmt(inp.get('notes'))} notes over {_fmt(inp.get('beats_per_bar'))} beats per bar and {_fmt(inp.get('bars'))} bars"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return f"The total beats are {_fmt(inp.get('beats_per_bar'))} times {_fmt(inp.get('bars'))}, which is {_fmt(res['total_beats'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The total beats are {_fmt(inp.get('beats_per_bar'))} times {_fmt(inp.get('bars'))}, which is {_fmt(res['total_beats'])}.",
            f"The notes per beat are {_fmt(inp.get('notes'))} over the total beats, which is {_fmt(res['notes_per_beat'])}.",
            f"The notes per bar are {_fmt(inp.get('notes'))} over {_fmt(inp.get('bars'))}, which is {_fmt(res['notes_per_bar'])}."]

def alt_line(inp, res):
    return f"Work it again from the beats: the beats per bar times the bars are {_fmt(res['total_beats'])} total beats."

def alt_agrees(inp, res):
    return int(inp.get("beats_per_bar")) * int(inp.get("bars")) == res["total_beats"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"total beats {_fmt(res['total_beats'])}",
            f"notes per beat {_fmt(res['notes_per_beat'])}",
            f"notes per bar {_fmt(res['notes_per_bar'])}",
            f"beats per note {_fmt(res['beats_per_note'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(0, 129)
        b = rng.randrange(1, 9)
        if n / (b * 8) > 1:
            over += 1
    return f"100 seeded pieces: {over} over one note per beat and {100 - over} at or under it."

inputs = {'notes': 64, 'beats_per_bar': 4, 'bars': 8}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

